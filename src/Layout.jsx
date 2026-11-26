import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../src/Components/Sidebar/Sidebar';
import Header from '../src/Components/Header/Header';
import { Flex } from '@mantine/core';

const Layout = ({ isSidebarOpen, setIsSidebarOpen, setColor }) => {
  const location = useLocation();
  // Determine if the current path is sign-in and conditionally render the layout
  const shouldHideLayout = location.pathname === '/';
  return (
    <Flex style={{ height: '100vh' }}>
      {!shouldHideLayout && <Sidebar isOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />}
      <Flex direction="column" style={{ flex: 1, minWidth: 0 }}>
        {!shouldHideLayout && (
          <Header
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
          />
        )}
        <Flex
          className="body"
          style={{
            flex: 1,
            overflow: 'auto',
            transition: 'margin-left 0.3s',
            width: '100%',
          }}
        >
          <Outlet />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default Layout;





// import { Outlet, useLocation } from 'react-router-dom';
// import { Sidebar } from '../src/Components/Sidebar/Sidebar';
// import Header from '../src/Components/Header/Header';
// import { Flex } from '@mantine/core';
// const Layout = ({ isSidebarOpen, setIsSidebarOpen, setColor }) => {
//   const location = useLocation();
//   // Determine if the current path is sign-in and conditionally render the layout
//   const shouldHideLayout = location.pathname === '/';
//   return (
//     <Flex style={{ height: '100vh' }}>
//       {!shouldHideLayout && <Sidebar isOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />}
//       <Flex direction="column" style={{ flex: 1, minWidth: 0 }}>
//         {!shouldHideLayout && (
//           <Header
//             isSidebarOpen={isSidebarOpen}
//             setIsSidebarOpen={setIsSidebarOpen}
//           />

//         )}
//         <Flex
//           className="body"
//           style={{
//             flex: 1,
//             overflow: 'auto',
//             transition: 'margin-left 0.3s',
//             width: '100%',
//           }}
//         >
//           {/* Outlet renders the matched child routes */}
//           <Outlet />
//         </Flex>
//       </Flex>
//     </Flex>
//   );
// };

// export default Layout;