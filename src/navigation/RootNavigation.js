import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useSelector } from "react-redux";
import AuthStack from "./AuthStack";
import MainTabs from "./MainTabs";

const RootNavigation = () => {
  const { isAuth } = useSelector((state) => state.user);

  console.log("RootNavigation → isAuth:", isAuth);

  return (
    <NavigationContainer>
      {isAuth ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default RootNavigation;
