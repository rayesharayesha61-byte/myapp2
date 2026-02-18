// // // // // // // import React, { useState } from 'react';
// // // // // // // import { NavigationContainer } from '@react-navigation/native';

// // // // // // // import Login from './components/Login';
// // // // // // // import AdminDashboard from './components/AdminDashboard';
// // // // // // // import StaffDashboard from './components/StaffDashboard';
// // // // // // // import Menu from './components/Menu';

// // // // // // // export default function App() {
// // // // // // //   const [screen, setScreen] = useState("Login");

// // // // // // //   return (
// // // // // // //     <NavigationContainer>
// // // // // // //       {screen === "Login" && (
// // // // // // //         <Login
// // // // // // //           onLogin={(userRole) => {
// // // // // // //             setScreen(userRole === "admin" ? "Admin" : "Staff");
// // // // // // //           }}
// // // // // // //         />
// // // // // // //       )}

// // // // // // //       {screen === "Admin" && <AdminDashboard />}
// // // // // // //       {screen === "Staff" && <StaffDashboard />}
// // // // // // //         {screen === "Menu" && <Menu />}
// // // // // // //     </NavigationContainer>
// // // // // // //   );
// // // // // // // }
// // // // // // import React, { useState } from "react";
// // // // // // import { NavigationContainer } from "@react-navigation/native";

// // // // // // import Login from "./components/Login";
// // // // // // import AdminDashboard from "./components/AdminDashboard";
// // // // // // import StaffDashboard from "./components/StaffDashboard";
// // // // // // import Menu from "./components/Menu";

// // // // // // export default function App() {
// // // // // //   const [screen, setScreen] = useState("Login");

// // // // // //   return (
// // // // // //     <NavigationContainer>

// // // // // //       {/* LOGIN */}
// // // // // //       {screen === "Login" && (
// // // // // //         <Login
// // // // // //           onLogin={(userRole) => {
// // // // // //             setScreen(userRole === "admin" ? "Admin" : "Staff");
// // // // // //           }}
// // // // // //         />
// // // // // //       )}

// // // // // //       {/* ADMIN DASHBOARD */}
// // // // // //       {screen === "Admin" && (
// // // // // //         <AdminDashboard
// // // // // //           onMenu={() => setScreen("Menu")}
// // // // // //           onLogout={() => setScreen("Login")}
// // // // // //         />
// // // // // //       )}

// // // // // //       {/* STAFF DASHBOARD */}
// // // // // //       {screen === "Staff" && (
// // // // // //         <StaffDashboard
// // // // // //           onMenu={() => setScreen("Menu")}
// // // // // //           onLogout={() => setScreen("Login")}
// // // // // //         />
// // // // // //       )}

// // // // // //       {/* MENU SCREEN */}
// // // // // //       {screen === "Menu" && (
// // // // // //         <Menu
// // // // // //           onBack={() => setScreen("Staff")}
// // // // // //         />
// // // // // //       )}

// // // // // //     </NavigationContainer>
// // // // // //   );
// // // // // // }
// // // // // import React, { useState } from "react";

// // // // // import Login from "./components/Login";
// // // // // import AdminDashboard from "./components/AdminDashboard";
// // // // // import StaffDashboard from "./components/StaffDashboard";
// // // // // import Menu from "./components/Menu";
// // // // // import Profile from "./components/Profile";

// // // // // export default function App() {
// // // // //   const [screen, setScreen] = useState("Login");

// // // // //   if (screen === "Login") {
// // // // //     return (
// // // // //       <Login
// // // // //         onLogin={(role) => setScreen(role === "admin" ? "Admin" : "Staff")}
// // // // //       />
// // // // //     );
// // // // //   }

// // // // //   if (screen === "Admin") {
// // // // //     return <AdminDashboard onMenu={() => setScreen("Menu")} />;
// // // // //   }

// // // // //   if (screen === "Staff") {
// // // // //     return <StaffDashboard onMenu={() => setScreen("Menu")} />;
// // // // //   }

// // // // //   if (screen === "Menu") {
// // // // //     return <Menu onBack={() => setScreen("Staff")} />;
// // // // //   }

// // // // //   if (screen === "Profile") {
// // // // //     return <Profile onBack={() => setScreen("Staff")} />;
// // // // //   }
// // // // //   return null;
// // // // // }
// // // // // import React, { useState } from "react";

// // // // // import Login from "./components/Login";
// // // // // import AdminDashboard from "./components/AdminDashboard";
// // // // // import StaffDashboard from "./components/StaffDashboard";
// // // // // import Menu from "./components/Menu";
// // // // // import Profile from "./components/Profile";
// // // // // import Order from "./components/Order";
// // // // // import Dashboard from "./components/Dashboard";
// // // // // import ForgotPassword from "./components/ForgotPassword";
// // // // // import Staffmanagement from "./components/Staffmanagement";
// // // // // export default function App() {
// // // // //   const [screen, setScreen] = useState("Login");

// // // // //   if (screen === "Login") {
// // // // //     return (
// // // // //       // <Login
// // // // //       //   onLogin={(role) => setScreen(role === "admin" ? "Admin" : "Staff")}
// // // // //       // />
// // // // //       <Login
// // // // //   onLogin={(role) => setScreen(role === "admin" ? "Admin" : "Staff")}
// // // // //   onForgot={() => setScreen("ForgotPassword")} // 👈 add this
// // // // // />
// // // // //     );
// // // // //   }

// // // // //   if (screen === "Admin") {
// // // // //     return <AdminDashboard onMenu={() => setScreen("Menu")}
// // // // //      onStaff={() => setScreen("Staffmanagement")}
// // // // //      />;
// // // // //   }

// // // // //   if (screen === "Staff") {
// // // // //     return (
// // // // //       <StaffDashboard
// // // // //         onMenu={() => setScreen("Menu")}
// // // // //         onProfile={() => setScreen("Profile")}
// // // // //          onOrder={() => setScreen("Order")}
// // // // //           onDashboard={() => setScreen("Dashboard")}
// // // // //       />
// // // // //     );
// // // // //   }

// // // // // //   if (screen === "ForgotPassword") {
// // // // // //   return (
// // // // // //     <ForgotPassword
// // // // // //       onBack={() => setScreen("Login")}
// // // // // //     />
// // // // // //   );
// // // // // // }
// // // // // if (screen === "ForgotPassword") {
// // // // //   return <ForgotPassword onBack={() => setScreen("Login")} />;
// // // // // }
// // // // //   if (screen === "Menu") {
// // // // //     return <Menu onBack={() => setScreen("Staff")} />;
// // // // //   }

// // // // //   if (screen === "Profile") {
// // // // //     return <Profile onBack={() => setScreen("Staff")} />;
// // // // //   }

// // // // //   if (screen === "Order") {
// // // // //     return <Order onBack={() => setScreen("Staff")} />;
// // // // //   }

// // // // //     if (screen === "Dashboard") {
// // // // //     return <Dashboard onBack={() => setScreen("Staff")} />;
// // // // //   }
// // // // //   return null;
// // // // // }
// // // // import React, { useState } from "react";

// // // // import Login from "./components/Login";
// // // // import AdminDashboard from "./components/AdminDashboard";
// // // // import StaffDashboard from "./components/StaffDashboard";
// // // // import Menu from "./components/Menu";
// // // // import Profile from "./components/Profile";
// // // // import Order from "./components/Order";
// // // // import Dashboard from "./components/Dashboard";
// // // // import ForgotPassword from "./components/ForgotPassword";
// // // // import StaffManagement from "./components/Staffmanagement"; // 🔥 make sure case matches filename

// // // // export default function App() {
// // // //   const [screen, setScreen] = useState("Login");

// // // //   if (screen === "Login") {
// // // //     return (
// // // //       <Login
// // // //         onLogin={(role) => setScreen(role === "admin" ? "Admin" : "Staff")}
// // // //         onForgot={() => setScreen("ForgotPassword")}
// // // //       />
// // // //     );
// // // //   }

// // // //   if (screen === "Admin") {
// // // //     return (
// // // //       <AdminDashboard
// // // //         onMenu={() => setScreen("Menu")}
// // // //         onStaff={() => setScreen("StaffManagement")} // 🔥 navigate to StaffManagement
       
// // // //       />
// // // //     );
// // // //   }

// // // //   if (screen === "Staff") {
// // // //     return (
// // // //       <StaffDashboard
// // // //         onMenu={() => setScreen("Menu")}
// // // //         onProfile={() => setScreen("Profile")}
// // // //         onOrder={() => setScreen("Order")}
// // // //         onDashboard={() => setScreen("Dashboard")}
// // // //       />
// // // //     );
// // // //   }

// // // //   if (screen === "StaffManagement") {
// // // //     return <StaffManagement onBack={() => setScreen("Admin")} />;
// // // //   }
 

// // // //   if (screen === "ForgotPassword") {
// // // //     return <ForgotPassword onBack={() => setScreen("Login")} />;
// // // //   }

// // // //   if (screen === "Menu") {
// // // //     return <Menu onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   if (screen === "Profile") {
// // // //     return <Profile onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   if (screen === "Order") {
// // // //     return <Order onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   if (screen === "Dashboard") {
// // // //     return <Dashboard onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   return null;
// // // // }
// // // // import React, { useState } from "react";

// // // // import Login from "./components/Login";
// // // // import AdminDashboard from "./components/AdminDashboard";
// // // // import StaffDashboard from "./components/StaffDashboard";
// // // // import Menu from "./components/Menu";
// // // // import Profile from "./components/Profile";
// // // // import Order from "./components/Order";
// // // // import Dashboard from "./components/Dashboard";
// // // // import ForgotPassword from "./components/ForgotPassword";
// // // // import StaffManagement from "./components/Staffmanagement"; 
// // // // import TotalSalesDashboard from "./components/TotalSalesDashboard";
// // // // import ItemWiseSalesAnalysis from "./components/ItemWiseSalesAnalysis"; // 🔥 import new screen

// // // // export default function App() {
// // // //   const [screen, setScreen] = useState("Login");

// // // //   if (screen === "Login") {
// // // //     return (
// // // //       <Login
// // // //         onLogin={(role) => setScreen(role === "admin" ? "Admin" : "Staff")}
// // // //         onForgot={() => setScreen("ForgotPassword")}
// // // //       />
// // // //     );
// // // //   }

// // // //   if (screen === "Admin") {
// // // //     return (
// // // //       <AdminDashboard
// // // //         onMenu={() => setScreen("Menu")}
// // // //         onStaff={() => setScreen("StaffManagement")}
// // // //         onSales={() => setScreen("TotalSalesDashboard")}
// // // //         onAnalysis={() => setScreen("ItemWiseSalesAnalysis")} // 🔥 add navigation
// // // //       />
// // // //     );
// // // //   }

// // // //   if (screen === "Staff") {
// // // //     return (
// // // //       <StaffDashboard
// // // //         onMenu={() => setScreen("Menu")}
// // // //         onProfile={() => setScreen("Profile")}
// // // //         onOrder={() => setScreen("Order")}
// // // //         onDashboard={() => setScreen("Dashboard")}
// // // //       />
// // // //     );
// // // //   }

// // // //   if (screen === "StaffManagement") {
// // // //     return <StaffManagement onBack={() => setScreen("Admin")} />;
// // // //   }

// // // //   if (screen === "TotalSalesDashboard") {
// // // //     return <TotalSalesDashboard onBack={() => setScreen("Admin")} />;
// // // //   }

// // // //   if (screen === "ItemWiseSalesAnalysis") {
// // // //     return <ItemWiseSalesAnalysis onBack={() => setScreen("Admin")} />; // 🔥 new screen
// // // //   }

// // // //   if (screen === "ForgotPassword") {
// // // //     return <ForgotPassword onBack={() => setScreen("Login")} />;
// // // //   }

// // // //   if (screen === "Menu") {
// // // //     return <Menu onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   if (screen === "Profile") {
// // // //     return <Profile onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   if (screen === "Order") {
// // // //     return <Order onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   if (screen === "Dashboard") {
// // // //     return <Dashboard onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   return null;
// // // // }
// // // // import React, { useState } from "react";

// // // // import Login from "./components/Login";
// // // // import AdminDashboard from "./components/AdminDashboard";
// // // // import StaffDashboard from "./components/StaffDashboard";
// // // // import Menu from "./components/Menu";
// // // // import Profile from "./components/Profile";
// // // // import Order from "./components/Order";
// // // // import Dashboard from "./components/Dashboard";
// // // // import ForgotPassword from "./components/ForgotPassword";
// // // // import ResetPassword from "./components/ResetPassword";
// // // // import StaffManagement from "./components/Staffmanagement";
// // // // import TotalSalesDashboard from "./components/TotalSalesDashboard";
// // // // import ItemWiseSalesAnalysis from "./components/ItemWiseSalesAnalysis";

// // // // export default function App() {
// // // //   const [screen, setScreen] = useState("Login");
// // // //   const [resetEmail, setResetEmail] = useState(""); // 🔥 OTP email store

// // // //   // 🔹 LOGIN
// // // //   if (screen === "Login") {
// // // //     return (
// // // //       <Login
// // // //         onLogin={(role) => setScreen(role === "admin" ? "Admin" : "Staff")}
// // // //         onForgot={() => setScreen("ForgotPassword")}
// // // //       />
// // // //     );
// // // //   }

// // // //   // 🔹 FORGOT PASSWORD
// // // //   if (screen === "ForgotPassword") {
// // // //     return (
// // // //       <ForgotPassword
// // // //         onBack={() => setScreen("Login")}
// // // //         onNext={(email) => {
// // // //           setResetEmail(email);      // 🔥 save email
// // // //           setScreen("ResetPassword");
// // // //         }}
// // // //       />
// // // //     );
// // // //   }

// // // //   // 🔹 RESET PASSWORD
// // // //   if (screen === "ResetPassword") {
// // // //     return (
// // // //       <ResetPassword
// // // //         email={resetEmail}
// // // //         onSuccess={() => setScreen("Login")}
// // // //       />
// // // //     );
// // // //   }

// // // //   // 🔹 ADMIN DASHBOARD
// // // //   if (screen === "Admin") {
// // // //     return (
// // // //       <AdminDashboard
// // // //         onMenu={() => setScreen("Menu")}
// // // //         onStaff={() => setScreen("StaffManagement")}
// // // //         onSales={() => setScreen("TotalSalesDashboard")}
// // // //         onAnalysis={() => setScreen("ItemWiseSalesAnalysis")}
// // // //       />
// // // //     );
// // // //   }

// // // //   // 🔹 STAFF DASHBOARD
// // // //   if (screen === "Staff") {
// // // //     return (
// // // //       <StaffDashboard
// // // //         onMenu={() => setScreen("Menu")}
// // // //         onProfile={() => setScreen("Profile")}
// // // //         onOrder={() => setScreen("Order")}
// // // //         onDashboard={() => setScreen("Dashboard")}
// // // //       />
// // // //     );
// // // //   }

// // // //   // 🔹 ADMIN SCREENS
// // // //   if (screen === "StaffManagement") {
// // // //     return <StaffManagement onBack={() => setScreen("Admin")} />;
// // // //   }

// // // //   if (screen === "TotalSalesDashboard") {
// // // //     return <TotalSalesDashboard onBack={() => setScreen("Admin")} />;
// // // //   }

// // // //   if (screen === "ItemWiseSalesAnalysis") {
// // // //     return <ItemWiseSalesAnalysis onBack={() => setScreen("Admin")} />;
// // // //   }

// // // //   // 🔹 STAFF SCREENS
// // // //   if (screen === "Menu") {
// // // //     return <Menu onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   if (screen === "Profile") {
// // // //     return <Profile onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   if (screen === "Order") {
// // // //     return <Order onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   if (screen === "Dashboard") {
// // // //     return <Dashboard onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   return null;
// // // // }
// // // // import React, { useState } from "react";

// // // // import Login from "./components/Login";
// // // // import AdminDashboard from "./components/AdminDashboard";
// // // // import StaffDashboard from "./components/StaffDashboard";
// // // // import Menu from "./components/Menu";
// // // // import Profile from "./components/Profile";
// // // // import Order from "./components/Order";
// // // // import Dashboard from "./components/Dashboard";
// // // // import ForgotPassword from "./components/ForgotPassword";
// // // // import ResetPassword from "./components/ResetPassword";
// // // // import StaffManagement from "./components/Staffmanagement";
// // // // import TotalSalesDashboard from "./components/TotalSalesDashboard";
// // // // import ItemWiseSalesAnalysis from "./components/ItemWiseSalesAnalysis";

// // // // export default function App() {
// // // //   const [screen, setScreen] = useState("Login");
// // // //   const [resetEmail, setResetEmail] = useState("");

// // // //   // 🔥 TABLE ORDER STATE
// // // //   const [selectedTable, setSelectedTable] = useState(null);
// // // //   const [cart, setCart] = useState([]);

// // // //   /* ---------------- LOGIN FLOW ---------------- */

// // // //   if (screen === "Login") {
// // // //     return (
// // // //       <Login
// // // //         onLogin={(role) => setScreen(role === "admin" ? "Admin" : "Staff")}
// // // //         onForgot={() => setScreen("ForgotPassword")}
// // // //       />
// // // //     );
// // // //   }

// // // //   if (screen === "ForgotPassword") {
// // // //     return (
// // // //       <ForgotPassword
// // // //         onBack={() => setScreen("Login")}
// // // //         onNext={(email) => {
// // // //           setResetEmail(email);
// // // //           setScreen("ResetPassword");
// // // //         }}
// // // //       />
// // // //     );
// // // //   }

// // // //   if (screen === "ResetPassword") {
// // // //     return (
// // // //       <ResetPassword
// // // //         email={resetEmail}
// // // //         onSuccess={() => setScreen("Login")}
// // // //       />
// // // //     );
// // // //   }

// // // //   /* ---------------- ADMIN ---------------- */

// // // //   if (screen === "Admin") {
// // // //     return (
// // // //       <AdminDashboard
// // // //         onMenu={() => setScreen("Menu")}
// // // //         onStaff={() => setScreen("StaffManagement")}
// // // //         onSales={() => setScreen("TotalSalesDashboard")}
// // // //         onAnalysis={() => setScreen("ItemWiseSalesAnalysis")}
// // // //       />
// // // //     );
// // // //   }

// // // //   if (screen === "StaffManagement") {
// // // //     return <StaffManagement onBack={() => setScreen("Admin")} />;
// // // //   }

// // // //   if (screen === "TotalSalesDashboard") {
// // // //     return <TotalSalesDashboard onBack={() => setScreen("Admin")} />;
// // // //   }

// // // //   if (screen === "ItemWiseSalesAnalysis") {
// // // //     return <ItemWiseSalesAnalysis onBack={() => setScreen("Admin")} />;
// // // //   }

// // // //   /* ---------------- STAFF ---------------- */

// // // //   if (screen === "Staff") {
// // // //     return (
// // // //       <StaffDashboard
// // // //         onTableSelect={(tableNo) => {
// // // //           setSelectedTable(tableNo);
// // // //           setCart([]);
// // // //           setScreen("Menu");
// // // //         }}
// // // //         onProfile={() => setScreen("Profile")}
// // // //         onOrder={() => setScreen("Order")}
// // // //         onDashboard={() => setScreen("Dashboard")}
// // // //       />
// // // //     );
// // // //   }

// // // //   if (screen === "Dashboard") {
// // // //     return (
// // // //       <Dashboard
// // // //         onTableSelect={(tableNo) => {
// // // //           setSelectedTable(tableNo);
// // // //           setCart([]);
// // // //           setScreen("Menu");
// // // //         }}
// // // //         onBack={() => setScreen("Staff")}
// // // //       />
// // // //     );
// // // //   }

// // // //   if (screen === "Menu") {
// // // //     return (
// // // //       <Menu
// // // //         table={selectedTable}
// // // //         cart={cart}
// // // //         setCart={setCart}
// // // //         onBack={() => setScreen("Dashboard")}
// // // //       />
// // // //     );
// // // //   }

// // // //   if (screen === "Profile") {
// // // //     return <Profile onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   if (screen === "Order") {
// // // //     return <Order onBack={() => setScreen("Staff")} />;
// // // //   }

// // // //   return null;
// // // // }
// // // import React, { useState } from "react";

// // // import Login from "./components/Login";
// // // import AdminDashboard from "./components/AdminDashboard";
// // // import StaffDashboard from "./components/StaffDashboard";
// // // import Menu from "./components/Menu";
// // // import Profile from "./components/Profile";
// // // import Order from "./components/Order";
// // // import Dashboard from "./components/Dashboard";
// // // import ForgotPassword from "./components/ForgotPassword";
// // // import ResetPassword from "./components/ResetPassword";
// // // import StaffManagement from "./components/Staffmanagement";
// // // import TotalSalesDashboard from "./components/TotalSalesDashboard";
// // // import ItemWiseSalesAnalysis from "./components/ItemWiseSalesAnalysis";

// // // export default function App() {
// // //   const [screen, setScreen] = useState("Login");
// // //   const [resetEmail, setResetEmail] = useState("");

// // //   // 🔥 TABLE ORDER STATE
// // //   const [selectedTable, setSelectedTable] = useState(null);
// // //   const [cart, setCart] = useState([]);
// // //   // tableAmounts: {1: total1, 2: total2, 3: total3}
// // // const [tableAmounts, setTableAmounts] = useState({ 1: 0, 2: 0, 3: 0 });

// // //   /* ---------------- LOGIN ---------------- */

// // //   if (screen === "Login") {
// // //     return (
// // //       <Login
// // //         onLogin={(role) => setScreen(role === "admin" ? "Admin" : "Staff")}
// // //         onForgot={() => setScreen("ForgotPassword")}
// // //       />
// // //     );
// // //   }

// // //   if (screen === "ForgotPassword") {
// // //     return (
// // //       <ForgotPassword
// // //         onBack={() => setScreen("Login")}
// // //         onNext={(email) => {
// // //           setResetEmail(email);
// // //           setScreen("ResetPassword");
// // //         }}
// // //       />
// // //     );
// // //   }

// // //   if (screen === "ResetPassword") {
// // //     return (
// // //       <ResetPassword
// // //         email={resetEmail}
// // //         onSuccess={() => setScreen("Login")}
// // //       />
// // //     );
// // //   }

// // //   /* ---------------- ADMIN ---------------- */

// // //   if (screen === "Admin") {
// // //     return (
// // //       <AdminDashboard
// // //         onStaff={() => setScreen("StaffManagement")}
// // //         onSales={() => setScreen("TotalSalesDashboard")}
// // //         onAnalysis={() => setScreen("ItemWiseSalesAnalysis")}
// // //       />
// // //     );
// // //   }

// // //   if (screen === "StaffManagement") {
// // //     return <StaffManagement onBack={() => setScreen("Admin")} />;
// // //   }

// // //   if (screen === "TotalSalesDashboard") {
// // //     return <TotalSalesDashboard onBack={() => setScreen("Admin")} />;
// // //   }

// // //   if (screen === "ItemWiseSalesAnalysis") {
// // //     return <ItemWiseSalesAnalysis onBack={() => setScreen("Admin")} />;
// // //   }

// // //   /* ---------------- STAFF ---------------- */

// // // if (screen === "Staff") {
// // //   return (
// // //     <StaffDashboard
// // //       onTableSelect={(tableNo) => {
// // //         setSelectedTable(tableNo);
// // //         setCart([]);
// // //         setScreen("Menu");
// // //       }}
// // //       onProfile={() => setScreen("Profile")}
// // //       onOrder={() => setScreen("Order")}
// // //       onDashboard={() => setScreen("Dashboard")}
// // //       tableAmounts={tableAmounts} // ✅ pass totals
// // //     />
// // //   );
// // // }

// // //   if (screen === "Dashboard") {
// // //     return (
// // //       <Dashboard
// // //         onTableSelect={(tableNo) => {
// // //           setSelectedTable(tableNo);
// // //           setCart([]);
// // //           setScreen("Menu");
// // //         }}
// // //         onBack={() => setScreen("Staff")}
// // //       />
// // //     );
// // //   }

// // //   if (screen === "Menu") {
// // //   return (
// // //     <Menu
// // //       table={selectedTable}
// // //       cart={cart}
// // //       setCart={setCart}
// // //       setTableAmounts={setTableAmounts} // ✅ allow Menu to update totals
// // //       onBack={() => setScreen("Dashboard")}
// // //     />
// // //   );
// // // }

// // //   if (screen === "Profile") {
// // //     return <Profile onBack={() => setScreen("Staff")} />;
// // //   }

// // //   if (screen === "Order") {
// // //     return <Order onBack={() => setScreen("Staff")} />;
// // //   }

// // //   return null;
// // // }
// // import React, { useState } from "react";
// // import Login from "./components/Login";
// // import StaffDashboard from "./components/StaffDashboard";
// // import Menu from "./components/Menu";
// // import Profile from "./components/Profile";
// // import Order from "./components/Order";
// // import Dashboard from "./components/Dashboard";

// // export default function App() {
// //   const [screen, setScreen] = useState("Login");
// //   const [selectedTable, setSelectedTable] = useState(null);
// //   const [cart, setCart] = useState([]);
  
// //   // Table amounts state
// //   const [tableAmounts, setTableAmounts] = useState({
// //     1: 0,
// //     2: 0,
// //     3: 0
// //   });

// //   // ---------------- LOGIN ----------------
// //   if (screen === "Login") {
// //     return (
// //       <Login
// //         onLogin={(role) => setScreen(role === "admin" ? "Admin" : "Staff")}
// //         onForgot={() => setScreen("ForgotPassword")}
// //       />
// //     );
// //   }

// //   // ---------------- STAFF ----------------
// //   if (screen === "Staff") {
// //     return (
// //       <StaffDashboard
// //         tableAmounts={tableAmounts} // pass table totals
// //         onTableSelect={(tableNo) => {
// //           setSelectedTable(tableNo);
// //           setCart([]);
// //           setScreen("Menu");
// //         }}
// //         onProfile={() => setScreen("Profile")}
// //         onOrder={() => setScreen("Order")}
// //         onDashboard={() => setScreen("Staff")}
// //       />
// //     );
// //   }

// //   if (screen === "Menu") {
// //     return (
// //       <Menu
// //         table={selectedTable}
// //         cart={cart}
// //         setCart={setCart}
// //         setTableAmounts={setTableAmounts} // update totals here
// //         onBack={() => setScreen("Staff")}
// //       />
// //     );
// //   }

// //   if (screen === "Profile") {
// //     return <Profile onBack={() => setScreen("Staff")} />;
// //   }

// //   if (screen === "Order") {
// //     return <Order onBack={() => setScreen("Staff")} />;
// //   }

// //   if (screen === "Dashboard") {
// //     return <Dashboard onBack={() => setScreen("Staff")} />;
// //   }

// //   return null;
// // }
// import React, { useState } from "react";
// import Login from "./components/Login";
// import AdminDashboard from "./components/AdminDashboard";
// import StaffDashboard from "./components/StaffDashboard";
// import Menu from "./components/Menu";
// import Profile from "./components/Profile";
// import Order from "./components/Order";

// export default function App() {
//   const [screen, setScreen] = useState("Login");
//   const [selectedTable, setSelectedTable] = useState(null);
//   const [cart, setCart] = useState([]);

//   // Track total amount per table
//   const [tableAmounts, setTableAmounts] = useState({
//     1: 0,
//     2: 0,
//     3: 0
//   });

//   // Track all orders per table
//   const [ordersByTable, setOrdersByTable] = useState({
//     1: [],
//     2: [],
//     3: []
//   });

//   // ---------------- LOGIN ----------------
//   if (screen === "Login") {
//     return (
//       <Login
//         onLogin={(role) => setScreen(role === "admin" ? "Admin" : "Staff")}
//         onForgot={() => setScreen("ForgotPassword")}
//       />
//     );
//   }

//   // ---------------- ADMIN ----------------
// if (screen === "Admin") {
//   return (
//     <AdminDashboard
//       onLogout={() => setScreen("Login")}
//       onOrders={() => setScreen("Order")}
//       tableAmounts={tableAmounts}
//       ordersByTable={ordersByTable}
//     />
//   );
// }

//   // // ---------------- STAFF ----------------
//   if (screen === "Staff") {
//     return (
//       <StaffDashboard
//         onTableSelect={(tableNo) => {
//           setSelectedTable(tableNo);
//           setCart([]);
//           setScreen("Menu");
//         }}
//         onProfile={() => setScreen("Profile")}
//         onOrder={() => setScreen("Order")}
//         onDashboard={() => setScreen("Staff")}
//         tableAmounts={tableAmounts}
//       />
//     );
//   }

//   if (screen === "Menu") {
//     return (
//       <Menu
//         table={selectedTable}
//         cart={cart}
//         setCart={setCart}
//         setTableAmounts={setTableAmounts}
//         ordersByTable={ordersByTable}
//         setOrdersByTable={setOrdersByTable}
//         onBack={() => setScreen("Staff")}
//         />
//     );
//   }

//   if (screen === "Order") {
//     return (
//       // <Order
//       //   ordersByTable={ordersByTable}
//       //   onBack={() => setScreen("Staff")}
//       // />
//       <Order
//   ordersByTable={ordersByTable}
//   setOrdersByTable={setOrdersByTable}
//   setTableAmounts={setTableAmounts}
//   onBack={() => setScreen("Staff")}
// />
//     );
//   }

//   if (screen === "Profile") {
//     return <Profile onBack={() => setScreen("Staff")} />;
//   }
 

//   return null;
// }
// import React, { useState } from "react";
// import Login from "./components/Login";
// import AdminDashboard from "./components/AdminDashboard";
// import StaffDashboard from "./components/StaffDashboard";
// import Menu from "./components/Menu";
// import Profile from "./components/Profile";
// import Order from "./components/Order";
// import AdminMenu from "./components/AdminMenu";
// import SupplierMenu from "./components/SupplierMenu";
// // 🔥 ADMIN SCREENS
// import StaffManagement from "./components/Staffmanagement";
// import TotalSalesDashboard from "./components/TotalSalesDashboard";
// import ItemWiseSalesAnalysis from "./components/ItemWiseSalesAnalysis";

// export default function App() {
//   const [screen, setScreen] = useState("Login");
//   const [selectedTable, setSelectedTable] = useState(null);
//   const [cart, setCart] = useState([]);
// const [menuItems, setMenuItems] = useState([]);
//   const [tableAmounts, setTableAmounts] = useState({
//     1: 0,
//     2: 0,
//     3: 0
//   });

//   const [ordersByTable, setOrdersByTable] = useState({
//     1: [],
//     2: [],
//     3: []
//   });

//   // ---------------- LOGIN ----------------
//   if (screen === "Login") {
//     return (
//       <Login
//         onLogin={(role) => setScreen(role === "admin" ? "Admin" : "Staff")}
//         onForgot={() => setScreen("ForgotPassword")}
//       />
//     );
//   }

//   // ---------------- ADMIN DASHBOARD ----------------
//   if (screen === "Admin") {
//     return (
//       <AdminDashboard
//         onMenu={() => setScreen("AdminMenu")}
//         onStaff={() => setScreen("StaffManagement")}
//         onSales={() => setScreen("TotalSales")}
//         onAnalysis={() => setScreen("ItemAnalysis")}
//       />
//     );
//   }

//   // ---------------- ADMIN MENU ----------------
//   // if (screen === "AdminMenu") {
//   //   return <AdminMenu onBack={() => setScreen("Admin")} />;
//   // }
// if (screen === "AdminMenu") {
//   return (
//     <AdminMenu
//       menuItems={menuItems}
//       setMenuItems={setMenuItems}
//       onBack={() => setScreen("Admin")}
//       onSupplier={() => setScreen("SupplierMenu")}
//     />
//   );
// }
//   // ---------------- STAFF MANAGEMENT ----------------
//   if (screen === "StaffManagement") {
//     return <StaffManagement onBack={() => setScreen("Admin")} />;
//   }

//   // ---------------- TOTAL SALES ----------------
//   if (screen === "TotalSales") {
//     return <TotalSalesDashboard onBack={() => setScreen("Admin")} />;
//   }

//   // ---------------- ITEM WISE ANALYSIS ----------------
//   if (screen === "ItemAnalysis") {
//     return <ItemWiseSalesAnalysis onBack={() => setScreen("Admin")} />;
//   }

//   // ---------------- STAFF ----------------
//   if (screen === "Staff") {
//     return (
//       <StaffDashboard
//         onTableSelect={(tableNo) => {
//           setSelectedTable(tableNo);
//           setCart([]);
//           setScreen("Menu");
//         }}
//         onProfile={() => setScreen("Profile")}
//         onOrder={() => setScreen("Order")}
//         onDashboard={() => setScreen("Staff")}
//          onMenu={() => setScreen("SupplierMenu")}
//         tableAmounts={tableAmounts}
//       />
//     );
//   }

//   if (screen === "Menu") {
//     return (
//       <Menu
//         table={selectedTable}
//         cart={cart}
//         setCart={setCart}
//         setTableAmounts={setTableAmounts}
//         ordersByTable={ordersByTable}
//         setOrdersByTable={setOrdersByTable}
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//   if (screen === "Order") {
//     return (
//       <Order
//         ordersByTable={ordersByTable}
//         setOrdersByTable={setOrdersByTable}
//         setTableAmounts={setTableAmounts}
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//   if (screen === "Profile") {
//     return <Profile onBack={() => setScreen("Staff")} />;
//   }
//   // if (screen === "SupplierMenu") {
//   //   return <SupplierMenu onBack={() => setScreen("Staff")} />;
//   // }
//   if (screen === "SupplierMenu") {
//   return (
//     <SupplierMenu
//       menuItems={menuItems}
//     />
//   );
// }
//   return null;
// }
// import React, { useState } from "react";

// // AUTH
// import Login from "./components/Login";
// import ForgotPassword from "./components/ForgotPassword";
// import ResetPassword from "./components/ResetPassword";

// // ADMIN
// import AdminDashboard from "./components/AdminDashboard";
// import AdminMenu from "./components/AdminMenu";
// import StaffManagement from "./components/Staffmanagement";
// import TotalSalesDashboard from "./components/TotalSalesDashboard";
// import ItemWiseSalesAnalysis from "./components/ItemWiseSalesAnalysis";

// // STAFF
// import StaffDashboard from "./components/StaffDashboard";
// import Menu from "./components/Menu";
// import Order from "./components/Order";
// import Profile from "./components/Profile";

// // SUPPLIER
// import SupplierMenu from "./components/SupplierMenu";
// import AccountSettings from "./components/AccountSettings";
// import EarningsReport from "./components/EarningsReport";
// import HelpSupport from "./components/HelpSupport";
// import Logout from "./components/Logout";

// export default function App() {

//   const [userRole, setUserRole] = useState(null);
//   const [screen, setScreen] = useState("Staff");
//   const [selectedTable, setSelectedTable] = useState(null);
//   const [cart, setCart] = useState([]);
//   const [menuItems, setMenuItems] = useState([]);

//   const [resetEmail, setResetEmail] = useState("");

//   const [tableAmounts, setTableAmounts] = useState({
//     1: 0,
//     2: 0,
//     3: 0,
//     4: 0,
//     5: 0,
//     6: 0
//   });

//   const [ordersByTable, setOrdersByTable] = useState({
//     1: [],
//     2: [],
//     3: [],
//     4: [],
//     5: [],
//     6: []
//   });

//   // ---------------- LOGIN ----------------
//   if (screen === "Login") {
//     return (
//       <Login
//         onLogin={(role) => {
//           setUserRole(role);
//           setScreen(role === "admin" ? "Admin" : "Staff");
//         }}
//         onForgot={() => setScreen("ForgotPassword")}
//       />
//     );
//   }

//   // ---------------- FORGOT PASSWORD ----------------
//  if (screen === "ForgotPassword") {
//   return (
//     <ForgotPassword
//       onNext={(email) => {
//         setResetEmail(email);
//         setScreen("ResetPassword");
//       }}
//       onBack={() => setScreen("Login")}
//     />
//   );
// }

//   // ---------------- RESET PASSWORD ----------------
//   if (screen === "ResetPassword") {
//     return (
//       <ResetPassword
//         email={resetEmail}
//         role={userRole}
//         onSuccess={() =>{
//           setScreen("Login")
//         }}
//         onBack={() => setScreen("Login")}
//       />
//     );
//   }

//   // ---------------- ADMIN DASHBOARD ----------------
//   if (screen === "Admin") {
//     return (
//       <AdminDashboard
//         onMenu={() => setScreen("AdminMenu")}
//         onStaff={() => setScreen("StaffManagement")}
//         onSales={() => setScreen("TotalSales")}
//         onAnalysis={() => setScreen("ItemAnalysis")}
//       />
//     );
//   }

//   // ---------------- ADMIN MENU ----------------
//   if (screen === "AdminMenu") {
//     return (
//       <AdminMenu
//         menuItems={menuItems}
//         setMenuItems={setMenuItems}
//         onBack={() => setScreen("Admin")}
//         onSupplier={() => setScreen("SupplierMenu")}
//       />
//     );
//   }

//   // ---------------- STAFF MANAGEMENT ----------------
//   if (screen === "StaffManagement") {
//     return <StaffManagement onBack={() => setScreen("Admin")} />;
//   }

//   // ---------------- TOTAL SALES ----------------
//   if (screen === "TotalSales") {
//     return <TotalSalesDashboard onBack={() => setScreen("Admin")} />;
//   }

//   // ---------------- ITEM WISE ANALYSIS ----------------
//   if (screen === "ItemAnalysis") {
//     return <ItemWiseSalesAnalysis onBack={() => setScreen("Admin")} />;
//   }

//   // ---------------- STAFF DASHBOARD ----------------
//   if (screen === "Staff") {
//     return (
//       <StaffDashboard
//         onTableSelect={(tableNo) => {
//           setSelectedTable(tableNo);
//           setCart([]);
//           setScreen("Menu");
//         }}
//         onProfile={() => setScreen("Profile")}
//         onOrder={() => setScreen("Order")}
//         onDashboard={() => setScreen("Staff")}
//         onMenu={() => setScreen("SupplierMenu")}
//         tableAmounts={tableAmounts}
//       />
//     );
//   }

//   // ---------------- MENU ----------------
//   if (screen === "Menu") {
//     return (
//       <Menu
//         table={selectedTable}
//         cart={cart}
//         setCart={setCart}
//         setTableAmounts={setTableAmounts}
//         ordersByTable={ordersByTable}
//         setOrdersByTable={setOrdersByTable}
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//   // ---------------- ORDERS ----------------
//   if (screen === "Order") {
//     return (
//       <Order
//         ordersByTable={ordersByTable}
//         setOrdersByTable={setOrdersByTable}
//         setTableAmounts={setTableAmounts}
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//    if (screen === "Profile") {
//     return <Profile onBack={() => setScreen("Staff")}
//       onAccount={() => setScreen("AccountSettings")}
//       onEarnings={() => setScreen("EarningsReport")}
//       onHelp={() => setScreen("HelpSupport")}
//       onLogout={() => setScreen("Logout")}
//     />;
//   }

//   if (screen === "AccountSettings") {
//     return <AccountSettings onBack={() => setScreen("Profile")} />;
//   }

//   if (screen === "EarningsReport") {
//     return <EarningsReport onBack={() => setScreen("Profile")} />;
//   }

//   if (screen === "HelpSupport") {
//     return <HelpSupport onBack={() => setScreen("Profile")} />;
//   }

//   if (screen === "Logout") {
//     return <Logout onConfirm={() => setScreen("Staff")} />;
//   }

//   // ---------------- PROFILE ----------------
//   if (screen === "Profile") {
//     return <Profile onBack={() => setScreen("Staff")} />;
//   }

//   // ---------------- SUPPLIER MENU ----------------
//   if (screen === "SupplierMenu") {
//     return <SupplierMenu menuItems={menuItems} />;
//   }

//   return null;
// }
// import React, { useState } from "react";

// // AUTH
// import Login from "./components/Login";
// import ForgotPassword from "./components/ForgotPassword";
// import ResetPassword from "./components/ResetPassword";

// // ADMIN
// import AdminDashboard from "./components/AdminDashboard";
// import AdminMenu from "./components/AdminMenu";
// import StaffManagement from "./components/Staffmanagement";
// import TotalSalesDashboard from "./components/TotalSalesDashboard";
// import ItemWiseSalesAnalysis from "./components/ItemWiseSalesAnalysis";

// // STAFF
// import StaffDashboard from "./components/StaffDashboard";
// import Menu from "./components/Menu";
// import Order from "./components/Order";
// import Profile from "./components/Profile";

// // SUPPLIER
// import SupplierMenu from "./components/SupplierMenu";
// import AccountSettings from "./components/AccountSettings";
// import EarningsReport from "./components/EarningsReport";
// import HelpSupport from "./components/HelpSupport";
// import Logout from "./components/Logout";

// export default function App() {
//   const [userRole, setUserRole] = useState(null);
//   const [screen, setScreen] = useState("Login"); // ✅ start with Login
//   const [selectedTable, setSelectedTable] = useState(null);
//   const [cart, setCart] = useState([]);
//   const [menuItems, setMenuItems] = useState([]);
//   const [resetEmail, setResetEmail] = useState("");

//   const [tableAmounts, setTableAmounts] = useState({
//     1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0
//   });

//   const [ordersByTable, setOrdersByTable] = useState({
//     1: [], 2: [], 3: [], 4: [], 5: [], 6: []
//   });

//   // -------- AUTH --------
//   if (screen === "Login") {
//     return (
//       <Login
//         onLogin={(role) => {
//           setUserRole(role);
//           setScreen(role === "admin" ? "Admin" : "Staff");
//         }}
//         onForgot={() => setScreen("ForgotPassword")}
//       />
//     );
//   }

//   if (screen === "ForgotPassword") {
//     return (
//       <ForgotPassword
//         onNext={(email) => {
//           setResetEmail(email);
//           setScreen("ResetPassword");
//         }}
//         onBack={() => setScreen("Login")}
//       />
//     );
//   }

//   if (screen === "ResetPassword") {
//     return (
//       <ResetPassword
//         email={resetEmail}
//         role={userRole}
//         onSuccess={() => setScreen("Login")}
//         onBack={() => setScreen("Login")}
//       />
//     );
//   }

//   // -------- ADMIN --------
//   if (screen === "Admin") {
//     return (
//       <AdminDashboard
//         onMenu={() => setScreen("AdminMenu")}
//         onStaff={() => setScreen("StaffManagement")}
//         onSales={() => setScreen("TotalSales")}
//         onAnalysis={() => setScreen("ItemAnalysis")}
//       />
//     );
//   }

//   if (screen === "AdminMenu") {
//     return (
//       <AdminMenu
//         menuItems={menuItems}
//         setMenuItems={setMenuItems}
//         onBack={() => setScreen("Admin")}
//         onSupplier={() => setScreen("SupplierMenu")}
//       />
//     );
//   }

//   if (screen === "StaffManagement") {
//     return <StaffManagement onBack={() => setScreen("Admin")} />;
//   }

//   if (screen === "TotalSales") {
//     return <TotalSalesDashboard onBack={() => setScreen("Admin")} />;
//   }

//   if (screen === "ItemAnalysis") {
//     return <ItemWiseSalesAnalysis onBack={() => setScreen("Admin")} />;
//   }

//   // -------- STAFF --------
//   if (screen === "Staff") {
//     return (
//       <StaffDashboard
//         onTableSelect={(tableNo) => {
//           setSelectedTable(tableNo);
//           setCart([]);
//           setScreen("Menu");
//         }}
//         onProfile={() => setScreen("Profile")}
//         onOrder={() => setScreen("Order")}
//         onDashboard={() => setScreen("Staff")}
//         onMenu={() => setScreen("SupplierMenu")}
//         tableAmounts={tableAmounts}
//       />
//     );
//   }

//   if (screen === "Menu") {
//     return (
//       <Menu
//         table={selectedTable}
//         cart={cart}
//         setCart={setCart}
//         setTableAmounts={setTableAmounts}
//         ordersByTable={ordersByTable}
//         setOrdersByTable={setOrdersByTable}
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//   if (screen === "Order") {
//     return (
//       <Order
//         ordersByTable={ordersByTable}
//         setOrdersByTable={setOrdersByTable}
//         setTableAmounts={setTableAmounts}
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//   // -------- PROFILE --------
//   if (screen === "Profile") {
//     return (
//       <Profile
//         onBack={() => setScreen("Staff")}
//         onAccount={() => setScreen("AccountSettings")}
//         onEarnings={() => setScreen("EarningsReport")}
//         onHelp={() => setScreen("HelpSupport")}
//         onLogout={() => setScreen("Logout")}
//       />
//     );
//   }

//   if (screen === "AccountSettings") {
//     return <AccountSettings onBack={() => setScreen("Profile")} />;
//   }

//   if (screen === "EarningsReport") {
//     return <EarningsReport onBack={() => setScreen("Profile")} />;
//   }

//   if (screen === "HelpSupport") {
//     return <HelpSupport onBack={() => setScreen("Profile")} />;
//   }

//   if (screen === "Logout") {
//     return <Logout onConfirm={() => setScreen("Login")} />;
//   }

//   // -------- SUPPLIER --------
//   if (screen === "SupplierMenu") {
//     return (
//       <SupplierMenu
//         menuItems={menuItems}
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//   return null;
// }
// import React, { useState, useEffect } from "react";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// // AUTH
// import Login from "./components/Login";
// import ForgotPassword from "./components/ForgotPassword";
// import ResetPassword from "./components/ResetPassword";

// // ADMIN
// import AdminDashboard from "./components/AdminDashboard";
// import AdminMenu from "./components/AdminMenu";
// import StaffManagement from "./components/Staffmanagement";
// import TotalSalesDashboard from "./components/TotalSalesDashboard";
// import ItemWiseSalesAnalysis from "./components/ItemWiseSalesAnalysis";

// // STAFF
// import StaffDashboard from "./components/StaffDashboard";
// import Menu from "./components/Menu";
// import Order from "./components/Order";
// import Profile from "./components/Profile";

// // SUPPLIER
// import SupplierMenu from "./components/SupplierMenu";
// import AccountSettings from "./components/AccountSettings";
// import EarningsReport from "./components/EarningsReport";
// import HelpSupport from "./components/HelpSupport";
// import Logout from "./components/Logout";

// export default function App() {
//   const [userRole, setUserRole] = useState(null);
//   const [screen, setScreen] = useState("Login");
//   const [selectedTable, setSelectedTable] = useState(null);
//   const [cart, setCart] = useState([]);
//   const [menuItems, setMenuItems] = useState([]);
//   const [resetEmail, setResetEmail] = useState("");

//   const [tableAmounts, setTableAmounts] = useState({
//     1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0
//   });

//   const [ordersByTable, setOrdersByTable] = useState({
//     1: [], 2: [], 3: [], 4: [], 5: [], 6: []
//   });

//   // 🔥 LOAD DATA WHEN APP STARTS
//   useEffect(() => {
//     loadStoredData();
//   }, []);

//   const loadStoredData = async () => {
//     try {
//       const amounts = await AsyncStorage.getItem("tableAmounts");
//       const orders = await AsyncStorage.getItem("ordersByTable");

//       if (amounts) setTableAmounts(JSON.parse(amounts));
//       if (orders) setOrdersByTable(JSON.parse(orders));
//     } catch (err) {
//       console.log("Storage load error", err);
//     }
//   };

//   // 🔥 SAVE TABLE AMOUNTS
//   useEffect(() => {
//     AsyncStorage.setItem("tableAmounts", JSON.stringify(tableAmounts));
//   }, [tableAmounts]);

//   // 🔥 SAVE ORDERS
//   useEffect(() => {
//     AsyncStorage.setItem("ordersByTable", JSON.stringify(ordersByTable));
//   }, [ordersByTable]);

//   // -------- AUTH --------
//   if (screen === "Login") {
//     return (
//       <Login
//         onLogin={(role) => {
//           setUserRole(role);
//           setScreen(role === "admin" ? "Admin" : "Staff");
//         }}
//         onForgot={() => setScreen("ForgotPassword")}
//       />
//     );
//   }

//   if (screen === "ForgotPassword") {
//     return (
//       <ForgotPassword
//         onNext={(email) => {
//           setResetEmail(email);
//           setScreen("ResetPassword");
//         }}
//         onBack={() => setScreen("Login")}
//       />
//     );
//   }

//   if (screen === "ResetPassword") {
//     return (
//       <ResetPassword
//         email={resetEmail}
//         role={userRole}
//         onSuccess={() => setScreen("Login")}
//         onBack={() => setScreen("Login")}
//       />
//     );
//   }

//   // -------- ADMIN --------
//   if (screen === "Admin") {
//     return (
//       <AdminDashboard
//         onMenu={() => setScreen("AdminMenu")}
//         onStaff={() => setScreen("StaffManagement")}
//         onSales={() => setScreen("TotalSales")}
//         onAnalysis={() => setScreen("ItemAnalysis")}
//       />
//     );
//   }

//   if (screen === "AdminMenu") {
//     return (
//       <AdminMenu
//         menuItems={menuItems}
//         setMenuItems={setMenuItems}
//         onBack={() => setScreen("Admin")}
//         onSupplier={() => setScreen("SupplierMenu")}
//       />
//     );
//   }

//   if (screen === "StaffManagement") {
//     return <StaffManagement onBack={() => setScreen("Admin")} />;
//   }

//   if (screen === "TotalSales") {
//     return <TotalSalesDashboard onBack={() => setScreen("Admin")} />;
//   }

//   if (screen === "ItemAnalysis") {
//     return <ItemWiseSalesAnalysis onBack={() => setScreen("Admin")} />;
//   }

//   // -------- STAFF --------
//   if (screen === "Staff") {
//     return (
//       <StaffDashboard
//         tableAmounts={tableAmounts}
//         onTableSelect={(tableNo) => {
//           setSelectedTable(tableNo);
//           setCart([]);
//           setScreen("Menu");
//         }}
//         onProfile={() => setScreen("Profile")}
//         onOrder={() => setScreen("Order")}
//         onDashboard={() => setScreen("Staff")}
//         onMenu={() => setScreen("SupplierMenu")}
//       />
//     );
//   }

//   if (screen === "Menu") {
//     return (
//       <Menu
//         table={selectedTable}
//         cart={cart}
//         setCart={setCart}
//         setTableAmounts={setTableAmounts}
//         ordersByTable={ordersByTable}
//         setOrdersByTable={setOrdersByTable}
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//   if (screen === "Order") {
//     return (
//       <Order
//         ordersByTable={ordersByTable}
//         setOrdersByTable={setOrdersByTable}
//         setTableAmounts={setTableAmounts}
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//   // -------- PROFILE --------
//   if (screen === "Profile") {
//     return (
//       <Profile
//         onBack={() => setScreen("Staff")}
//         onAccount={() => setScreen("AccountSettings")}
//         onEarnings={() => setScreen("EarningsReport")}
//         onHelp={() => setScreen("HelpSupport")}
//         onLogout={() => setScreen("Logout")}
//       />
//     );
//   }

//   if (screen === "AccountSettings") {
//     return <AccountSettings onBack={() => setScreen("Profile")} />;
//   }

//   if (screen === "EarningsReport") {
//     return <EarningsReport onBack={() => setScreen("Profile")} />;
//   }

//   if (screen === "HelpSupport") {
//     return <HelpSupport onBack={() => setScreen("Profile")} />;
//   }

//   if (screen === "Logout") {
//     return <Logout onConfirm={() => setScreen("Login")} />;
//   }

//   // -------- SUPPLIER --------
//   if (screen === "SupplierMenu") {
//     return (
//       <SupplierMenu
//         menuItems={menuItems}
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//   return null;
// }
// import React, { useState, useEffect } from "react";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// // AUTH
// import Login from "./components/Login";
// import ForgotPassword from "./components/ForgotPassword";
// import ResetPassword from "./components/ResetPassword";

// // ADMIN
// import AdminDashboard from "./components/AdminDashboard";
// import AdminMenu from "./components/AdminMenu";
// import StaffManagement from "./components/Staffmanagement";
// import TotalSalesDashboard from "./components/TotalSalesDashboard";
// import ItemWiseSalesAnalysis from "./components/ItemWiseSalesAnalysis";

// // STAFF
// import StaffDashboard from "./components/StaffDashboard";
// import Menu from "./components/Menu";
// import Order from "./components/Order";
// import Profile from "./components/Profile";

// // SUPPLIER
// import SupplierMenu from "./components/SupplierMenu";
// import AccountSettings from "./components/AccountSettings";
// import EarningsReport from "./components/EarningsReport";
// import HelpSupport from "./components/HelpSupport";
// import Logout from "./components/Logout";

// export default function App() {
//   const [userRole, setUserRole] = useState(null);
//   const [screen, setScreen] = useState("Login");
//   const [selectedTable, setSelectedTable] = useState(null);
//   const [cart, setCart] = useState([]);
//   const [menuItems, setMenuItems] = useState([]);
//   const [resetEmail, setResetEmail] = useState("");

//   const [tableAmounts, setTableAmounts] = useState({
//     1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0
//   });

//   const [ordersByTable, setOrdersByTable] = useState({
//     1: [], 2: [], 3: [], 4: [], 5: [], 6: []
//   });

//   // 🔥 LOAD DATA WHEN APP STARTS
//   useEffect(() => {
//     loadStoredData();
//   }, []);

//   const loadStoredData = async () => {
//     try {
//       const amounts = await AsyncStorage.getItem("tableAmounts");
//       const orders = await AsyncStorage.getItem("ordersByTable");

//       if (amounts) setTableAmounts(JSON.parse(amounts));
//       if (orders) setOrdersByTable(JSON.parse(orders));
//     } catch (err) {
//       console.log("Storage load error", err);
//     }
//   };

//   useEffect(() => {
//   const loadData = async () => {
//     const saved = await AsyncStorage.getItem("ORDERS_DATA");
//     if (saved) {
//       const parsed = JSON.parse(saved);
//       setOrdersByTable(parsed.ordersByTable || {});
//       setTableAmounts(parsed.tableAmounts || {});
//     }
//   };
//   loadData();
// }, []);useEffect(() => {
//   AsyncStorage.setItem(
//     "ORDERS_DATA",
//     JSON.stringify({ ordersByTable, tableAmounts })
//   );
// }, [ordersByTable, tableAmounts]);
//   // 🔥 SAVE TABLE AMOUNTS
//   useEffect(() => {
//     AsyncStorage.setItem("tableAmounts", JSON.stringify(tableAmounts));
//   }, [tableAmounts]);

//   // 🔥 SAVE ORDERS
//   useEffect(() => {
//     AsyncStorage.setItem("ordersByTable", JSON.stringify(ordersByTable));
//   }, [ordersByTable]);

//   // -------- AUTH --------
//   if (screen === "Login") {
//     return (
//       <Login
//         onLogin={(role) => {
//           setUserRole(role);
//           setScreen(role === "admin" ? "Admin" : "Staff");
//         }}
//         onForgot={() => setScreen("ForgotPassword")}
//       />
//     );
//   }

//   if (screen === "ForgotPassword") {
//     return (
//       <ForgotPassword
//         onNext={(email) => {
//           setResetEmail(email);
//           setScreen("ResetPassword");
//         }}
//         onBack={() => setScreen("Login")}
//       />
//     );
//   }

//   if (screen === "ResetPassword") {
//     return (
//       <ResetPassword
//         email={resetEmail}
//         role={userRole}
//         onSuccess={() => setScreen("Login")}
//         onBack={() => setScreen("Login")}
//       />
//     );
//   }

//   // -------- ADMIN --------
//   if (screen === "Admin") {
//     return (
//       <AdminDashboard
//         onMenu={() => setScreen("AdminMenu")}
//         onStaff={() => setScreen("StaffManagement")}
//         onSales={() => setScreen("TotalSales")}
//         onAnalysis={() => setScreen("ItemAnalysis")}
//       />
//     );
//   }

//   if (screen === "AdminMenu") {
//     return (
//       <AdminMenu
//         menuItems={menuItems}
//         setMenuItems={setMenuItems}
//         onBack={() => setScreen("Admin")}
//         onSupplier={() => setScreen("SupplierMenu")}
//       />
//     );
//   }

//   if (screen === "StaffManagement") {
//     return <StaffManagement onBack={() => setScreen("Admin")} />;
//   }

//   if (screen === "TotalSales") {
//     return <TotalSalesDashboard onBack={() => setScreen("Admin")} />;
//   }

//   if (screen === "ItemAnalysis") {
//     return <ItemWiseSalesAnalysis onBack={() => setScreen("Admin")} />;
//   }

//   // -------- STAFF --------
//   if (screen === "Staff") {
//     return (
//       <StaffDashboard
//         tableAmounts={tableAmounts}
//         onTableSelect={(tableNo) => {
//           setSelectedTable(tableNo);
//           setCart([]);
//           setScreen("Menu");
//         }}
//         onProfile={() => setScreen("Profile")}
//         onOrder={() => setScreen("Order")}
//         onDashboard={() => setScreen("Staff")}
//         onMenu={() => setScreen("SupplierMenu")}
//       />
//     );
//   }

//   if (screen === "Menu") {
//     return (
//       <Menu
//         table={selectedTable}
//         cart={cart}
//         setCart={setCart}
//         setTableAmounts={setTableAmounts}
//         ordersByTable={ordersByTable}
//         setOrdersByTable={setOrdersByTable}
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//   if (screen === "Order") {
//     return (
//       <Order
//         ordersByTable={ordersByTable}
//         setOrdersByTable={setOrdersByTable}
//         setTableAmounts={setTableAmounts}
      
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//   // -------- PROFILE --------
//   if (screen === "Profile") {
//     return (
//       <Profile
//         onBack={() => setScreen("Staff")}
//         onAccount={() => setScreen("AccountSettings")}
//         onEarnings={() => setScreen("EarningsReport")}
//         onHelp={() => setScreen("HelpSupport")}
//         onLogout={() => setScreen("Logout")}
//       />
//     );
//   }

//   if (screen === "AccountSettings") {
//     return <AccountSettings onBack={() => setScreen("Profile")} />;
//   }

//   if (screen === "EarningsReport") {
//     return <EarningsReport onBack={() => setScreen("Profile")} />;
//   }

//   if (screen === "HelpSupport") {
//     return <HelpSupport onBack={() => setScreen("Profile")} />;
//   }

//   if (screen === "Logout") {
//     return <Logout onConfirm={() => setScreen("Login")} />;
//   }

//   // -------- SUPPLIER --------
//   if (screen === "SupplierMenu") {
//     return (
//       <SupplierMenu
//         menuItems={menuItems}
//         onBack={() => setScreen("Staff")}
//       />
//     );
//   }

//   return null;
// }
import React, { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// AUTH
import Login from "./components/Login";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";

// ADMIN
import AdminDashboard from "./components/AdminDashboard";
import AdminMenu from "./components/AdminMenu";
import StaffManagement from "./components/Staffmanagement";
import TotalSalesDashboard from "./components/TotalSalesDashboard";
import ItemWiseSalesAnalysis from "./components/ItemWiseSalesAnalysis";

// STAFF
import StaffDashboard from "./components/StaffDashboard";
import Menu from "./components/Menu";
import Order from "./components/Order";
import Profile from "./components/Profile";

// SUPPLIER
import SupplierMenu from "./components/SupplierMenu";
import AccountSettings from "./components/AccountSettings";
import EarningsReport from "./components/EarningsReport";
import HelpSupport from "./components/HelpSupport";
import Logout from "./components/Logout";

export default function App() {
  const [userRole, setUserRole] = useState(null);
  const [screen, setScreen] = useState("Login");
  const [selectedTable, setSelectedTable] = useState(null);
  const [cart, setCart] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [resetEmail, setResetEmail] = useState("");

  const [tableAmounts, setTableAmounts] = useState({
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0
  });

  const [ordersByTable, setOrdersByTable] = useState({
    1: [], 2: [], 3: [], 4: [], 5: [], 6: []
  });

  // 🔥 LOAD DATA (ON APP START)
  useEffect(() => {
    const loadData = async () => {
      try {
        const saved = await AsyncStorage.getItem("ORDERS_DATA");
        if (saved) {
          const parsed = JSON.parse(saved);
          setOrdersByTable(parsed.ordersByTable || {
            1: [], 2: [], 3: [], 4: [], 5: [], 6: []
          });
          setTableAmounts(parsed.tableAmounts || {
            1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0
          });
        }
      } catch (e) {
        console.log("Load error", e);
      }
    };

    loadData();
  }, []);

  // 💾 SAVE DATA (AUTO)
  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem(
          "ORDERS_DATA",
          JSON.stringify({ ordersByTable, tableAmounts })
        );
      } catch (e) {
        console.log("Save error", e);
      }
    };

    saveData();
  }, [ordersByTable, tableAmounts]);

  // -------- AUTH --------
  if (screen === "Login") {
    return (
      <Login
        onLogin={(role) => {
          setUserRole(role);
          setScreen(role === "admin" ? "Admin" : "Staff");
        }}
        onForgot={() => setScreen("ForgotPassword")}
      />
    );
  }

  if (screen === "ForgotPassword") {
    return (
      <ForgotPassword
        onNext={(email) => {
          setResetEmail(email);
          setScreen("ResetPassword");
        }}
        onBack={() => setScreen("Login")}
      />
    );
  }

  if (screen === "ResetPassword") {
    return (
      <ResetPassword
        email={resetEmail}
        role={userRole}
        onSuccess={() => setScreen("Login")}
        onBack={() => setScreen("Login")}
      />
    );
  }

  // -------- ADMIN --------
  if (screen === "Admin") {
    return (
      <AdminDashboard
        onMenu={() => setScreen("AdminMenu")}
        onStaff={() => setScreen("StaffManagement")}
        onSales={() => setScreen("TotalSales")}
        onAnalysis={() => setScreen("ItemAnalysis")}
      />
    );
  }

  if (screen === "AdminMenu") {
    return (
      <AdminMenu
        menuItems={menuItems}
        setMenuItems={setMenuItems}
        onBack={() => setScreen("Admin")}
        onSupplier={() => setScreen("SupplierMenu")}
      />
    );
  }

  if (screen === "StaffManagement") {
    return <StaffManagement onBack={() => setScreen("Admin")} />;
  }

  if (screen === "TotalSales") {
    return <TotalSalesDashboard onBack={() => setScreen("Admin")} />;
  }

  if (screen === "ItemAnalysis") {
    return <ItemWiseSalesAnalysis onBack={() => setScreen("Admin")} />;
  }

  // -------- STAFF --------
  if (screen === "Staff") {
    return (
      <StaffDashboard
        tableAmounts={tableAmounts}
        onTableSelect={(tableNo) => {
          setSelectedTable(tableNo);
          setCart([]);
          setScreen("Menu");
        }}
        onProfile={() => setScreen("Profile")}
        onOrder={() => setScreen("Order")}
        onDashboard={() => setScreen("Staff")}
        onMenu={() => setScreen("SupplierMenu")}
      />
    );
  }

  if (screen === "Menu") {
    return (
      <Menu
        table={selectedTable}
        cart={cart}
        setCart={setCart}
        setTableAmounts={setTableAmounts}
        ordersByTable={ordersByTable}
        setOrdersByTable={setOrdersByTable}
        onBack={() => setScreen("Staff")}
      />
    );
  }

  if (screen === "Order") {
    return (
      <Order
        ordersByTable={ordersByTable}
        setOrdersByTable={setOrdersByTable}
        setTableAmounts={setTableAmounts}
        onBack={() => setScreen("Staff")}
      />
    );
  }

  // -------- PROFILE --------
  if (screen === "Profile") {
    return (
      <Profile
        onBack={() => setScreen("Staff")}
        onAccount={() => setScreen("AccountSettings")}
        onEarnings={() => setScreen("EarningsReport")}
        onHelp={() => setScreen("HelpSupport")}
        onLogout={() => setScreen("Logout")}
      />
    );
  }

  if (screen === "AccountSettings") {
    return <AccountSettings onBack={() => setScreen("Profile")} />;
  }

  if (screen === "EarningsReport") {
    return <EarningsReport onBack={() => setScreen("Profile")} />;
  }

  if (screen === "HelpSupport") {
    return <HelpSupport onBack={() => setScreen("Profile")} />;
  }

  if (screen === "Logout") {
    return <Logout onConfirm={() => setScreen("Login")} />;
  }

  // -------- SUPPLIER --------
  if (screen === "SupplierMenu") {
    return (
      <SupplierMenu
        menuItems={menuItems}
        onBack={() => setScreen("Staff")}
      />
    );
  }

  return null;
}