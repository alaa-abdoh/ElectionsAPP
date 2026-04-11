import { FaWhatsapp, FaFacebook } from "react-icons/fa";
import schoolIcon from "../assets/Nablus industrial school icon.jpeg"
 
function Footer() {
  return (
    <footer>
      <div className="footer-container">

        {/* قسم المدرسة */}
        <div className="footer-section">
          <h3>مدرسة نابلس الثانوية الصناعية</h3>
          <img src={schoolIcon} alt="logo" className="footer-logo" />
        </div>

        {/* روابط */}
        <div className="footer-section">
          <h3>روابط</h3>

          <a href="#top">الرئيسية</a>
          <a href="#calculateSection">حساب المقاعد</a>
          <a 
            href="https://www.facebook.com/nablusvss" 
            target="_blank"
            rel="noopener noreferrer"
            style={{display:"flex", alignItems:"center"}}

          >
            <FaFacebook/>
            <span style={{paddingRight:"10px"}}>صفحة المدرسة</span>
          </a>
        </div>

        {/* تواصل */}
        <div className="footer-section">
          <h3>تواصل معنا</h3>

          <a
            href="https://wa.me/972595508446"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp"
            style={{display:"flex", alignItems:"center"}}
          >
            <FaWhatsapp />
            <span>0595508446</span>
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 جميع الحقوق محفوظة
      </div>
    </footer>
  );
}

export default Footer;