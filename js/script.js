// 1. تعريف العناصر
const themeToggleBtn = document.getElementById( 'theme-toggle' ); // تأكد أن هذا هو ID الزر عندك
const bodyElement = document.body;

// 2. دالة لتفعيل الوضع المظلم
const enableDarkMode = () =>
{
  bodyElement.setAttribute( 'data-theme', 'dark' );
  localStorage.setItem( 'theme', 'dark' ); // حفظ الحالة
};

// 3. دالة لتفعيل الوضع الفاتح
const disableDarkMode = () =>
{
  bodyElement.setAttribute( 'data-theme', 'light' );
  localStorage.setItem( 'theme', 'light' ); // حفظ الحالة
};

// 4. فحص التفضيلات عند تحميل الصفحة (Critical Step)
const currentTheme = localStorage.getItem( 'theme' );

if ( currentTheme === 'dark' )
{
  enableDarkMode();
} else
{
  disableDarkMode(); // الوضع الافتراضي
}

// 5. الاستماع لضغطة الزر لتبديل الوضع
themeToggleBtn.addEventListener( 'click', () =>
{
  const theme = bodyElement.getAttribute( 'data-theme' );

  if ( theme === 'dark' )
  {
    disableDarkMode();
  } else
  {
    enableDarkMode();
  }
} );

document.querySelectorAll( '.filter-btn' ).forEach( button =>
{
  button.addEventListener( 'click', () =>
  {
    // إزالة الكلاس active من الكل وإضافته للزر المضغوط
    document.querySelectorAll( '.filter-btn' ).forEach( btn => btn.classList.remove( 'active' ) );
    button.classList.add( 'active' );

    const filterValue = button.getAttribute( 'data-filter' );
    const cards = document.querySelectorAll( '.portfolio-card' );

    cards.forEach( card =>
    {
      if ( filterValue === 'all' || card.getAttribute( 'data-category' ) === filterValue )
      {
        card.style.display = 'block';
        // إضافة أنيميشن بسيط عند الظهور
        card.style.animation = 'fadeIn 0.5s ease forwards';
      } else
      {
        card.style.display = 'none';
      }
    } );
  } );
} );

// document.addEventListener( 'DOMContentLoaded', () =>
// {
//   // نحدد جميع الروابط في القائمة الصفراء وقائمة الأيقونات اليمين
//   const allLinks = document.querySelectorAll( '.sidebar-nav a, .side-navbar .nav-link' );
//   const allSections = document.querySelectorAll( '.page-section' );
//   allLinks.forEach( link =>
//   {
//     link.addEventListener( 'click', function ()
//     {
//       // 1. إزالة كلاس active من كل الروابط في القائمتين
//       allLinks.forEach( item => item.classList.remove( 'active' ), allSections.forEach( sec => sec.classList.remove( 'active-page' )
//       )
//       );

//       // 2. إضافة كلاس active للرابط الذي تم الضغط عليه حالياً
//       this.classList.add( 'active' ),
//         // 2.5 إضافة كلاس active-page للقسم المقابل للرابط الذي تم الضغط عليه
//         document.querySelector( this.getAttribute( 'href' ) ).classList.add( 'active-page' );

//       // 3. (إضافي) إذا كنت تريد أن تضغط على أيقونة اليمين فتتفعل الكلمة المقابلة لها في اليسار:
//       const targetHref = this.getAttribute( 'href' );
//       document.querySelectorAll( `a[href="${ targetHref }"]` ).forEach( matchingLink =>
//       {
//         matchingLink.classList.add( 'active' );
//       } );
//     } );
//   } );
// } );

document.addEventListener( "DOMContentLoaded", () =>
{
  const navLinks = document.querySelectorAll( ".sidebar-nav a, .side-navbar a ,.btn-more" );
  const sections = document.querySelectorAll( ".page-section" );

  function showSection ( targetId )
  {
    // 1. إخفاء جميع الأقسام
    sections.forEach( section =>
    {
      section.classList.remove( "active-section" );
      section.style.display = "none";
    } );

    // 2. إظهار القسم المطلوب فقط
    const targetSection = document.getElementById( targetId );
    if ( targetSection )
    {
      targetSection.style.display = "flex"; // استخدم flex أو block حسب تصميمك
      setTimeout( () =>
      {
        targetSection.classList.add( "active-section" );
      }, 10 );
    }

    // 3. تحديث حالة الروابط في الـ Navbar
    navLinks.forEach( link =>
    {
      link.classList.remove( "active" );
      if ( link.getAttribute( "href" ) === `#${ targetId }` )
      {
        link.classList.add( "active" );
      }
    } );

    // 4. حفظ القسم الحالي في الـ LocalStorage
    localStorage.setItem( "lastActivePage", targetId );
  }

  // الاستماع للضغط على الروابط
  navLinks.forEach( link =>
  {
    link.addEventListener( "click", ( e ) =>
    {
      e.preventDefault();
      const targetId = link.getAttribute( "href" ).substring( 1 );
      showSection( targetId );
    } );
  } );

  // عند تحميل الصفحة (Refresh): استرجاع آخر قسم أو فتح الـ Home
  const savedSection = localStorage.getItem( "lastActivePage" ) || "home";
  showSection( savedSection );
} );