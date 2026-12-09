import pptx

prs = pptx.Presentation(r'C:\Users\yashc\Downloads\ppp.pptx')
slide1 = prs.slides[0]

for idx, shape in enumerate(slide1.shapes):
    if shape.has_text_frame:
        print(f"--- Shape {idx} ({shape.name}) ---")
        print(f"Left: {shape.left}, Top: {shape.top}, Width: {shape.width}, Height: {shape.height}")
        for p_idx, p in enumerate(shape.text_frame.paragraphs):
            print(f"  P{p_idx} text: '{p.text}' | align: {p.alignment}")
            for r_idx, r in enumerate(p.runs):
                font_name = r.font.name if r.font else None
                font_size = r.font.size.pt if (r.font and r.font.size) else None
                bold = r.font.bold if r.font else None
                color = r.font.color.rgb if (r.font and r.font.color and r.font.color.type == 1) else None
                print(f"    Run {r_idx}: '{r.text}' | Font: {font_name}, Size: {font_size}, Bold: {bold}, Color: {color}")
