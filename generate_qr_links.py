#!/usr/bin/env python3
"""
Lab Equipment QR Code Generator - LINKS TO AUTO-BORROW PAGES
Run: python3 generate_qr_links.py
Scans → your-site.com/?qr=COMP001 → AUTO-BORROWS!
"""

import qrcode
import os
from PIL import Image, ImageDraw, ImageFont
from urllib.parse import quote

# ⚙️ CONFIGURE YOUR SERVER URL HERE
BASE_URL = "http:/192.168.0.108:8000" # ← CHANGE THIS TO YOUR IP:PORT
# BASE_URL = "http://localhost:8000"     # Local testing
# BASE_URL = "https://yourdomain.com"    # Live server

# Create qrcodes folder
os.makedirs("qrcodes", exist_ok=True)

# ALL LAB EQUIPMENT DATA (34 items)
EQUIPMENT_LIST = [
    # Computer Lab
    ("COMP001", "Laptop Dell XPS", "#4facfe"),
    ("COMP002", "Monitor LG 24 inch", "#4facfe"), 
    ("COMP003", "Keyboard Logitech", "#4facfe"),
    ("COMP004", "Mouse Wireless", "#4facfe"),
    
    # Physics Lab
    ("PHYS001", "Oscilloscope Tektronix", "#43e97b"),
    ("PHYS002", "Multimeter Fluke", "#43e97b"),
    ("PHYS003", "Function Generator", "#43e97b"),
    ("PHYS004", "Resistor Kit", "#43e97b"),
    
    # Chemistry Lab
    ("CHEM001", "Digital Balance", "#ff6b6b"),
    ("CHEM002", "pH Meter", "#ff6b6b"),
    ("CHEM003", "Burette Set", "#ff6b6b"),
    ("CHEM004", "Pipette Set", "#ff6b6b"),
    ("CHEM005", "Hot Plate", "#ff6b6b"),
    
    # Biology Lab
    ("BIO001", "Microscope Olympus", "#00b894"),
    ("BIO002", "Centrifuge", "#00b894"),
    ("BIO003", "Incubator", "#00b894"),
    ("BIO004", "Petri Dishes (Pack)", "#00b894"),
    ("BIO005", "Pipette Fillers", "#00b894"),
    
    # Electronics Lab
    ("ELEC001", "Soldering Iron", "#fdcb6e"),
    ("ELEC002", "Breadboard Kit", "#fdcb6e"),
    ("ELEC003", "Multimeter UNI-T", "#fdcb6e"),
    ("ELEC004", "Logic Analyzer", "#fdcb6e"),
    ("ELEC005", "Arduino Uno Kit", "#fdcb6e")
]

def generate_qr_link(qr_id, item_name, lab_color):
    """Generate QR code with DIRECT LINK to auto-borrow"""
    
    # ✅ QR LINKS DIRECTLY TO YOUR SYSTEM
    qr_url = f"{BASE_URL}/?qr={qr_id}"
    
    print(f"🔗 Creating QR for {qr_id}: {qr_url}")
    
    qr = qrcode.QRCode(
        version=2,  # Larger for URLs
        error_correction=qrcode.constants.ERROR_CORRECT_H,  # 30% error correction
        box_size=10,
        border=4,
    )
    qr.add_data(qr_url)
    qr.make(fit=True)
    
    # Generate QR image
    img = qr.make_image(fill_color="black", back_color="white")
    qr_resized = img.resize((280, 280), Image.Resampling.LANCZOS)
    
    # Create styled canvas (400x500px print-ready)
    canvas = Image.new('RGB', (400, 500), color="#f8f9fa")
    draw = ImageDraw.Draw(canvas)
    
    # Paste QR code
    qr_pos = (60, 50)
    qr_box = (qr_pos[0], qr_pos[1], qr_pos[0] + 280, qr_pos[1] + 280)
    canvas.paste(qr_resized, qr_box)
    
    # Lab-colored border
    border_rect = [55, 45, 335, 335]
    draw.rectangle(border_rect, outline=lab_color, width=6)
    
    # Fonts
    try:
        font_large = ImageFont.truetype("arial.ttf", 20)
        font_small = ImageFont.truetype("arial.ttf", 14)
        font_mono = ImageFont.truetype("courier.ttf", 16)
    except:
        font_large = ImageFont.load_default()
        font_small = ImageFont.load_default()
        font_mono = ImageFont.load_default()
    
    # Title: "SCAN TO BORROW"
    draw.text((120, 360), "SCAN TO BORROW", fill="#2c3e50", font=font_large)
    
    # Equipment name (wrapped)
    name_lines = [item_name[i:i+22] for i in range(0, len(item_name), 22)]
    y_offset = 395
    for line in name_lines:
        draw.text((35, y_offset), line, fill="#34495e", font=font_small)
        y_offset += 22
    
    # QR ID (monospace)
    draw.text((120, 455), f"ID: {qr_id}", fill="#2c3e50", font=font_mono)
    
    # URL (small)
    url_text = qr_url.replace(BASE_URL, "...")[-30:]
    draw.text((30, 475), url_text, fill="#7f8c8d", font=font_small)
    
    # Lab color indicator
    draw.rectangle([30, 495, 70, 510], fill=lab_color)
    
    # Save
    filename = f"qrcodes/{qr_id}.png"
    canvas.save(filename, "PNG", quality=95, optimize=True)
    return filename

def main():
    print("🔬 Lab Equipment QR LINK GENERATOR")
    print("=" * 70)
    print(f"🌐 Base URL: {BASE_URL}")
    print(f"📊 Generating {len(EQUIPMENT_LIST)} QR LINKS...")
    print()
    
    success_count = 0
    for qr_id, item_name, lab_color in EQUIPMENT_LIST:
        try:
            generate_qr_link(qr_id, item_name, lab_color)
            success_count += 1
            print(f"✅ {qr_id:8} | {item_name[:25]:25} | {BASE_URL}/?qr={qr_id}")
        except Exception as e:
            print(f"❌ {qr_id}: {e}")
    
    print("\n" + "=" * 70)
    print(f"🎉 SUCCESS! {success_count}/{len(EQUIPMENT_LIST)} QR LINKS generated!")
    print("\n📋 PHYSICAL SETUP:")
    print("1. PRINT qrcodes/*.png (4x5 inches)")
    print("2. STICK on equipment")
    print("3. Student scans → AUTO-BORROWS!")
    print("\n🌐 Test scan: Open phone browser")
    print(f"   → {BASE_URL}/?qr=COMP001")
    print("\n🚀 Serve files:")
    print("   python3 -m http.server 8000")
    print("   Phone: http://YOUR-IP:8000")

if __name__ == "__main__":
    main()
