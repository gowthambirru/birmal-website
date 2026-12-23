"""After the static build, run with Python Playwright and Chrome (or set BROWSER_CHANNEL)."""

import os
import re
from pathlib import Path
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright

OUT = Path(__file__).resolve().parents[1] / "out"


def serve_export(route):
    url = urlsplit(route.request.url)
    path = (OUT / unquote(url.path).lstrip("/")).resolve()
    if url.hostname != "site.test" or not path.is_relative_to(OUT):
        route.abort()
        return
    if path.is_dir():
        path /= "index.html"
    if not path.is_file():
        route.fulfill(status=404)
        return
    if path.suffix == ".js":
        route.fulfill(path=path, content_type="text/javascript")
    else:
        route.fulfill(path=path)


def check(browser, name, *, width=1366, touch=False, reduced=False, scripts=True, block_chunks=False):
    page = browser.new_page(
        viewport={"width": width, "height": 920},
        has_touch=touch,
        reduced_motion="reduce" if reduced else "no-preference",
        java_script_enabled=scripts,
    )
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*", serve_export)
    if block_chunks:
        page.route("**/_next/static/**/*.js", lambda route: route.abort())
    page.goto("https://site.test/")
    pack = page.locator(".pack-cycle")
    floating = page.locator(".bottle-float")
    hero = page.locator(".pine-hero")

    if touch:
        pack.tap()
        expect(page.locator(".pack-controls span")).to_have_text("5 Litres")
        expect(floating).to_have_css("animation-name", "none")

    pack.hover()
    expect(floating).to_have_css("animation-name", "float-pack")
    expect(page.locator(".bottle-tilt")).not_to_have_css("transform", "none")
    ripple = page.locator(".floor-ripple")
    assert ripple.evaluate("e => getComputedStyle(e, '::before').animationName") == "ripple"
    if scripts:
        expect(hero).to_have_attribute("data-tracking", "")
        # Verify the pointer really drives the transform, even without Next.js.
        box = pack.bounding_box()
        y = box["y"] + box["height"] / 2
        page.mouse.move(box["x"] + box["width"] * 0.25, y)
        expect(hero).to_have_attribute("style", re.compile(r"--mx: -0\."))
        page.mouse.move(box["x"] + box["width"] * 0.75, y)
        expect(hero).to_have_attribute("style", re.compile(r"--mx: 0\."))
    page.mouse.move(1, 1)
    expect(floating).to_have_css("animation-name", "none")

    if reduced:
        page.get_by_role("button", name="Reduce animations").click()
        page.reload()
        pack.hover()
        expect(floating).to_have_css("animation-name", "none")
        page.get_by_role("button", name="Enable animations").click()
        pack.hover()
        expect(floating).to_have_css("animation-name", "float-pack")

    assert not errors, errors
    page.close()
    print(name, "passed")


def check_promotion(browser):
    page = browser.new_page(viewport={"width": 320, "height": 568}, has_touch=True)
    page.route("**/*", serve_export)
    page.goto("https://site.test/")
    dialog = page.get_by_role("dialog")
    expect(dialog).to_have_count(0)
    page.get_by_role("button", name="Check prices").tap()
    expect(dialog).to_be_visible(timeout=8000)
    assert dialog.evaluate("d => d.scrollWidth <= d.clientWidth && d.scrollHeight <= d.clientHeight")
    dialog.get_by_role("button", name="5 Litres").tap()
    expect(dialog).to_contain_text("1,450")
    expect(dialog.get_by_role("link", name="Buy now")).to_have_attribute(
        "href", "/contact/?type=purchase&size=5l#enquiry"
    )
    page.keyboard.press("Escape")
    expect(dialog).to_have_count(0)
    expect(page.locator(".pack-controls span")).to_have_text("5 Litres")
    page.reload()
    page.wait_for_timeout(3200)
    expect(dialog).to_have_count(0)
    page.evaluate("""() => {
        window.reveals = 0;
        document.addEventListener("animationstart", e => {
            if (e.animationName === "scroll-in") window.reveals++;
        });
        document.querySelector("#how-to-use").scrollIntoView({behavior: "instant"});
    }""")
    page.wait_for_function("window.reveals > 0", timeout=3000)
    page.get_by_role("button", name="Reduce animations").tap()
    page.evaluate("window.reveals = 0; document.querySelector('#packs').scrollIntoView()")
    page.wait_for_timeout(400)
    assert not page.evaluate("window.reveals")
    page.close()
    print("mobile promotion and scroll effects passed")


def check_bulk_quote(browser):
    page = browser.new_page(viewport={"width": 360, "height": 800})
    page.route("**/*", serve_export)
    page.goto("https://site.test/bulk-floor-cleaner/")
    status = page.locator('[role="status"]')
    buckets = page.get_by_label("5 L buckets per day")
    days = page.get_by_label("Cleaning days per month")
    quote = page.get_by_role("link", name="Get a quote for this amount")
    expect(status).to_contain_text("4.5 L")
    for value in ("", "0", "-1", "2.5", "10001"):
        buckets.fill(value)
        expect(quote).to_have_count(0)
    buckets.fill("2")
    days.fill("32")
    expect(quote).to_have_count(0)
    days.fill("26")
    expect(status).to_contain_text("0.78 L")
    days.fill("1")
    buckets.fill("333")
    expect(status).to_contain_text("1 × 5 L can")
    buckets.fill("334")
    expect(status).to_contain_text("2 × 5 L cans")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    quote.click()
    expect(page.locator("#contact-type")).to_have_value("wholesale")
    expect(page.locator("#contact-msg")).to_have_value(re.compile(r".*2 × 5 L cans.*334 buckets.*5\.01 L.*"))
    page.goto("https://site.test/contact/?type=wholesale&size=5l&buckets=0&days=1")
    expect(page.locator("#contact-msg")).to_have_value(re.compile("Please send a wholesale quote for BIRMAL.*"))
    page.close()
    print("bulk usage, input limits and quote handoff passed")


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            channel=os.environ.get("BROWSER_CHANNEL", "chrome"), args=["--disable-gpu"]
        )
        check(browser, "desktop")
        check(browser, "touch followed by mouse", touch=True)
        check(browser, "narrow window", width=620)
        check(browser, "motion preference", reduced=True)
        check(browser, "missing application scripts", block_chunks=True)
        check(browser, "CSS fallback", scripts=False)
        check_promotion(browser)
        check_bulk_quote(browser)
        browser.close()
