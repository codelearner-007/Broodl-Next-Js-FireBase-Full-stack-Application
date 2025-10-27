1. Install the next project using
    npx create-next-app@14
    without typescript

    and complete the remain process 
    and 
    npm run dev

2. We can create meta data for differnet pages 
    like here we did in dashboard page 
    So when we are on dashboard page, our meta data changes accordingly

3. Till that 
    We make a "Dashboard" Route and in it make a file for the isAuthentication logic and display different components accordingly
    make a components folder in the root directory and make
    "Dashboard.js"
    "Hero.js"
    "Login.js"
    "Main.js"

    Here we use main component as the  

export default function RootLayout({ children }) {
  const header = (
    <header className="p-4 sm:p-8 flex items-center justify-between gap-4">
      <h1></h1>
      Header
    </header>
  );

  const footer = <footer>Footer</footer>;

  return (
    <html lang="en">
      <body className="w-full max-w-[1000px] mx-auto text-sm sm:text-base min-h-screen flex flex-col ">
        {header}
        {children}
        {footer}
      </body>
    </html>
  );
}

<!-- ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// -->
<!-- ////////////////////////////////////////////////////// FireBase Setting ////////////////////////////////////////////////////////// -->
<!-- ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// -->

1. npm install firebase