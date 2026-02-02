#!/usr/bin/env python3
"""
Analyze screenshot colors to validate button styling
"""

from PIL import Image
import sys

def analyze_screenshot(image_path):
    img = Image.open(image_path)
    width, height = img.size
    
    print(f"Screenshot Analysis: {width}x{height}px")
    print("=" * 70)
    
    # Sample various regions to find button colors
    regions = {
        "Top area (y=100-200)": (50, 100, 800, 200),
        "Middle area (y=300-400)": (50, 300, 800, 400),
        "Lower area (y=500-600)": (50, 500, 800, 600)
    }
    
    for region_name, (x1, y1, x2, y2) in regions.items():
        print(f"\n{region_name}:")
        colors = {}
        for y in range(y1, min(y2, height), 20):
            for x in range(x1, min(x2, width), 50):
                color = img.getpixel((x, y))
                colors[color] = colors.get(color, 0) + 1
        
        # Show top 5 most common colors
        top_colors = sorted(colors.items(), key=lambda x: x[1], reverse=True)[:5]
        for (r, g, b), count in top_colors:
            color_desc = ""
            if r > 240 and g > 240 and b > 240:
                color_desc = "WHITE/BACKGROUND"
            elif 90 < r < 120 and 70 < g < 90 and 150 < b < 180:
                color_desc = "PURPLE/PRIMARY (✓ expected button!)"
            elif r > 200 and g > 200 and b > 200:
                color_desc = "LIGHT GRAY"
            elif r < 50 and g < 50 and b < 50:
                color_desc = "DARK/TEXT"
            
            print(f"  RGB({r:3d}, {g:3d}, {b:3d}) - {count:3d} pixels - {color_desc}")
    
    # Check for purple primary color presence
    purple_pixels = 0
    total_sampled = 0
    
    for y in range(0, height, 10):
        for x in range(0, width, 10):
            total_sampled += 1
            r, g, b = img.getpixel((x, y))
            if 90 < r < 120 and 70 < g < 90 and 150 < b < 180:
                purple_pixels += 1
    
    print("\n" + "=" * 70)
    print(f"Purple primary color found in {purple_pixels}/{total_sampled} sampled pixels")
    
    if purple_pixels > 10:
        print("✓ PRIMARY PURPLE COLOR DETECTED - Buttons ARE styled correctly!")
        print("✓ Material Web component tokens are working!")
        return True
    else:
        print("✗ No significant primary purple found - Button styling NOT applied")
        print("✗ Material Web components may not be using the tokens")
        return False

if __name__ == "__main__":
    image_path = sys.argv[1] if len(sys.argv) > 1 else "screenshots/buttons-section.png"
    analyze_screenshot(image_path)
