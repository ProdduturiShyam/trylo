import pptx
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor

def update_presentation():
    input_file = r'C:\Users\yashc\Downloads\ppp.pptx'
    prs = pptx.Presentation(input_file)
    
    slide1 = prs.slides[0]
    
    # 1. Remove the old student/guide shape (Shape 6) if found
    sp_tree = slide1.shapes._spTree
    for shape in list(slide1.shapes):
        if shape.has_text_frame and "PROJECT STUDENT" in shape.text_frame.text:
            sp_tree.remove(shape._element)
            
    # 2. Add Left Text Box for Student Details
    st_box = slide1.shapes.add_textbox(Inches(0.6), Inches(5.2), Inches(4.2), Inches(1.5))
    tf_st = st_box.text_frame
    tf_st.word_wrap = True
    
    p0 = tf_st.paragraphs[0]
    p0.text = "PROJECT STUDENT"
    p0.font.bold = True
    p0.font.size = Pt(14)
    p0.font.color.rgb = RGBColor(16, 44, 87) # Navy
    
    p1 = tf_st.add_paragraph()
    p1.text = "NAGABHIRU YASHWANTH SAI, 44111243"
    p1.font.bold = True
    p1.font.size = Pt(13)
    p1.font.color.rgb = RGBColor(30, 30, 30)
    
    p2 = tf_st.add_paragraph()
    p2.text = "CSE"
    p2.font.size = Pt(11)
    p2.font.color.rgb = RGBColor(50, 50, 50)
    
    # 3. Add Right Text Box for Guide Details
    gd_box = slide1.shapes.add_textbox(Inches(5.2), Inches(5.2), Inches(4.2), Inches(1.5))
    tf_gd = gd_box.text_frame
    tf_gd.word_wrap = True
    
    p0 = tf_gd.paragraphs[0]
    p0.text = "GUIDE"
    p0.font.bold = True
    p0.font.size = Pt(14)
    p0.font.color.rgb = RGBColor(16, 44, 87) # Navy
    
    p1 = tf_gd.add_paragraph()
    p1.text = "Ms. R. Velvizhi,"
    p1.font.bold = True
    p1.font.size = Pt(13)
    p1.font.color.rgb = RGBColor(30, 30, 30)
    
    p2 = tf_gd.add_paragraph()
    p2.text = "Assistant Professor, CSE"
    p2.font.size = Pt(11)
    p2.font.color.rgb = RGBColor(50, 50, 50)

    # Save output to Desktop and Downloads
    out1 = r'C:\Users\yashc\OneDrive\Desktop\ppp.pptx'
    out2 = r'C:\Users\yashc\OneDrive\Desktop\ppp_edited.pptx'
    out3 = r'C:\Users\yashc\OneDrive\Desktop\Employee_Attendance_HR_Management_System.pptx'
    
    prs.save(out1)
    prs.save(out2)
    prs.save(out3)
    
    print(f"Successfully modified Slide 1 of {input_file} and saved to Desktop!")

if __name__ == "__main__":
    update_presentation()
