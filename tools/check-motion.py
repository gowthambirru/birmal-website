"""After the static build, run with Python Playwright and Chrome (or set BROWSER_CHANNEL)."""

import os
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


def check(browser, name, *, width=1366, touch=False, reduced=False, scripts=True):
    page = browser.new_page(
        viewport={"width": width, "height": 920},
        has_touch=touch,
        reduced_motion="reduce" if reduced else "no-preference",
        java_script_enabled=scripts,
    )
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*", serve_export)
    page.goto("https://site.test/")
    pack = page.locator(".pack-cycle")
    floating = page.locator(".bottle-float")
    hero = page.locator(".pine-hero")

    if touch:
        pack.tap()
        expect(page.locator(".pack-controls span")).to_have_text("5 Litres")
        expect(floating).to_have_css("animation-name", "none")

    if reduced:
        pack.hover()
        expect(floating).to_have_css("animation-name", "none")
        page.get_by_role("button", name="Enable animations").click()

    pack.hover()
    expect(floating).to_have_css("animation-name", "float-pack")
    if scripts:
        expect(hero).to_have_attribute("data-tracking", "")
        expect(page.locator(".bottle-tilt")).not_to_have_css("transform", "none")
    page.mouse.move(1, 1)
    expect(floating).to_have_css("animation-name", "none")

    if reduced:
        page.reload()
        disable = page.get_by_role("button", name="Reduce animations")
        expect(disable).to_be_visible()
        pack.hover()
        expect(floating).to_have_css("animation-name", "float-pack")
        disable.click()
        pack.hover()
        expect(floating).to_have_css("animation-name", "none")

    assert not errors, errors
    page.close()
    print(name, "passed")


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            channel=os.environ.get("BROWSER_CHANNEL", "chrome"), args=["--disable-gpu"]
        )
        check(browser, "desktop")
        check(browser, "touch followed by mouse", touch=True)
        check(browser, "narrow window", width=620)
        check(browser, "motion preference", reduced=True)
        check(browser, "CSS fallback", scripts=False)
        browser.close()
