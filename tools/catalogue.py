"""After bun run build, run python tools/catalogue.py with Playwright, PyMuPDF,
Pillow and qrcode installed. Uses the site's cached fonts and local pack shots.
"""
import base64
import json
import re
import subprocess
import tempfile
from html import escape
from pathlib import Path

import pymupdf
import qrcode
from PIL import Image
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
public = root / "public"
out = public / "catalogue"
config = json.loads(subprocess.check_output(
    ["bun", "-e", 'import { BRAND_CONFIG } from "./src/config/brand.ts"; console.log(JSON.stringify(BRAND_CONFIG))'],
    cwd=root
))
packs = config["products"]
contacts = config["contacts"]
phone = re.sub(r"\D", "", contacts["primaryPhone"])
order = "https://birmal.in/contact/"
site = "https://birmal.in/"
logo = (public / "images/birmal-logo-cutout.webp").as_uri()
photo = (public / "images/lifestyle/birmal-marble-mop.webp").as_uri()
css = "".join(p.read_text(encoding="utf8") for p in (root / "out/_next/static/css").glob("*.css"))


def font(family):
    name = re.search(r"font-family:__" + family + r"_[^}]*?url\(([^)]*?\.p\.woff2)\)", css)[1]
    data = (root / "out" / name.lstrip("/")).read_bytes()
    return "data:font/woff2;base64," + base64.b64encode(data).decode("ascii")


def bottle(i, height):
    src = (public / packs[i]["cutoutImage"].lstrip("/")).as_uri()
    return f'<img style="height:{height}px" src="{src}" alt="{packs[i]["volume"]}">'


def price(i):
    return f'₹{packs[i]["mrp"]:,}'


def link(i):
    return site + "products/?size=" + packs[i]["id"] + "#packs"


def heading(section, page):
    return f'<header><img src="{logo}"><span>{section}</span><b>0{page} / 04</b></header>'


def foot(text):
    return f'<footer><span>{text}</span><a href="{site}">birmal.in</a></footer>'


def home_packs():
    details = [
        ("200 ml", "Trial bottle", "Try the pine fragrance in a small flat or keep a bottle for the guest bathroom."),
        ("500 ml", "Daily use", "At one bucket a day, this bottle lasts just over a month."),
        ("1 litre", "Family pack", "At two buckets a day, one bottle covers 33 days of mopping."),
    ]
    rows = ""
    for i, (size, label, copy) in enumerate(details):
        n = packs[i]["bucketsCount"]
        rows += f"""<a class="row" href="{link(i)}">
          <div class="shot">{bottle(i, 151 + i * 19)}</div>
          <div class="copy"><small>{label}</small><h3>{size}</h3><p>{copy}</p>
          <strong>{n} buckets &nbsp; / &nbsp; {n * 5} L of solution</strong></div>
          <div class="mrp"><small>MRP</small>{price(i)}</div>
        </a>"""
    return rows


def comparison():
    rows = ""
    for i, pack in enumerate(packs):
        n = pack["bucketsCount"]
        cost = pack["mrp"] / n
        size = ["200 ml", "500 ml", "1 L", "5 L"][i]
        rows += f'<tr><td><a href="{link(i)}">{size}</a></td><td>{n}</td><td>₹{cost:.2f}</td><td>{price(i)}</td></tr>'
    return rows


def render(work):
    qr = work / "order.png"
    qrcode.make(order, box_size=14, border=4).save(qr)
    address = contacts["address"]
    cover = "".join(f'<a href="{link(i)}">{bottle(i,h)}</a>' for i, h in [(3,468),(2,375),(1,302),(0,220)])
    content = f"""
    <!doctype html><html lang="en-IN"><meta charset="utf-8">
    <title>BIRMAL Pine Floor Cleaner | 2026 Product Catalogue</title>
    <style>
    @font-face {{font-family:Body;src:url("{font('Plus_Jakarta_Sans')}");font-weight:400 800}}
    {Path(__file__).with_name('catalogue.css').read_text(encoding='utf8')}
    </style><body>
    <section class="cover">
      <div class="top"><img width="168" src="{logo}"><small>Product catalogue &nbsp; / &nbsp; 2026</small></div>
      <h1><span>Concentrated</span><br><em>Pine Floor Cleaner</em></h1>
      <p>Marble &nbsp; / &nbsp; Granite &nbsp; / &nbsp; Tiles</p>
      <svg class="arc" viewBox="0 0 794 635" xmlns="http://www.w3.org/2000/svg">
        <path fill="#cbe770" d="M0 301 Q400 -90 794 89 V635H0Z"/>
        <path fill="#0c583d" d="M0 327 Q375 -47 794 89 V635H0Z"/>
        <path fill="#083b2d" d="M0 483 Q368 406 794 470 V635H0Z"/>
      </svg>
      <div class="lineup">{cover}</div>
      <div class="sizes">200 ml <i></i> 500 ml <i></i> 1 litre <i></i> 5 litres</div>
      {foot("Birrumalae Pharma &nbsp; / &nbsp; Hyderabad")}
    </section>
    <section class="home">
      {heading("Household range", 2)}
      <h2>Find your size</h2>
      <p>Each size uses the same dose of 15 ml in 5 litres of water.</p>
      <div class="rows">{home_packs()}</div>
      {foot("Maximum retail prices include all taxes")}
    </section>
    <section class="bulk">
      {heading("Commercial range", 3)}
      <div class="feature">
        <div class="arch">{bottle(3, 386)}</div>
        <small>Bulk pack</small>
        <h2>5 litre can</h2>
        <p>For housekeeping teams cleaning offices, schools and apartment common areas.</p>
        <h3>{packs[3]["bucketsCount"]} buckets</h3>
        <p>That’s {packs[3]["solutionLitres"]:,} litres of mopping solution from a single can.</p>
        <a href="{link(3)}">MRP &nbsp; {price(3)}</a>
      </div>
      <div class="compare">
        <h3>Compare all four sizes</h3>
        <table>
          <thead><tr><th>Pack</th><th>5 L buckets</th><th>Cost / bucket</th><th>MRP</th></tr></thead>
          <tbody>{comparison()}</tbody>
        </table>
        <p>Calculated at MRP using whole 5 litre buckets and 15 ml of cleaner per bucket. All MRPs include taxes.</p>
      </div>
      {foot('<a href="' + site + 'bulk-floor-cleaner/">Ask for a bulk quote</a>')}
    </section>
    <section class="guide">
      {heading("How to use & order", 4)}
      <div class="lifestyle" style="background-image:url('{photo}')">
        <h2>Two caps.<br>Five litres.</h2>
      </div>
      <div class="steps">
        <p><b>01</b><span><strong>Sweep</strong>Remove loose dust and grit before mopping.</span></p>
        <p><b>02</b><span><strong>Dilute</strong>Mix two caps (15 ml) in 5 litres of clean water.</span></p>
        <p><b>03</b><span><strong>Mop</strong>Wring out the mop, wipe the floor and let it air-dry.</span></p>
      </div>
      <div class="orders">
        <a class="qr" href="{order}"><img width="152" src="{qr.as_uri()}"><small>Contact us</small></a>
        <h3>Customer care</h3>
        <p>Send your PIN code, pack size and quantity to check availability or ask for a trade quote.</p>
        <a class="phone" href="tel:+{phone}">{contacts["primaryPhone"]}</a>
        <p>{contacts["hours"]}</p>
        <a href="mailto:{contacts["email"]}">{contacts["email"]}</a> &nbsp; / &nbsp; <a href="mailto:{contacts["corporateEmail"]}">{contacts["corporateEmail"]}</a>
      </div>
      <div class="maker"><strong>Manufactured by Birrumalae Pharma Private Limited</strong>
       <p>{escape(address["line1"])}, {address["line2"]},<br>Hyderabad, Telangana {address["pincode"]}, India</p></div>
      {foot("CIN &nbsp; " + config["cin"])}
    </section>
    </body></html>"""
    source = work / "catalogue.html"
    source.write_text(content, encoding="utf8")
    pdf = work / "birmal-product-catalogue-2026.pdf"
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="msedge", headless=True)
        page = browser.new_page()
        page.goto(source.as_uri())
        page.evaluate("document.fonts.ready")
        assert page.evaluate("Array.from(document.images).every(i => i.naturalWidth)")
        page.pdf(path=pdf, print_background=True, prefer_css_page_size=True, tagged=True)
        browser.close()
    with pymupdf.open(pdf) as doc:
        assert len(doc) == 4
        assert "Shed No. 8" in doc[-1].get_text()
        assert any(item.get("uri") == order for item in doc[-1].get_links())
        for i, page in enumerate(doc, 1):
            pixels = page.get_pixmap(matrix=pymupdf.Matrix(2.5, 2.5))
            preview = Image.frombytes("RGB", (pixels.width, pixels.height), pixels.samples)
            preview.save(out / "previews" / f"page_{i}.png")
            preview.save(out / "previews" / f"page_{i}.webp", quality=90, method=6)
    (out / pdf.name).write_bytes(pdf.read_bytes())


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as folder:
        render(Path(folder))
