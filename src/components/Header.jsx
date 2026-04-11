import schoolIcon from "../assets/Nablus industrial school icon.jpeg"
function Header(){
    return(
        <header id="top">
            <div className="container">
                <img src={schoolIcon} alt="icon"/>
                <p>مدرسة نابلس الثانوية الصناعية</p>
                <a href="#calculateSection">احسب المقاعد</a>
            </div>
        </header>
    )
}
export default Header;