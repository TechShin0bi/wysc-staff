import React from "react";

const AuthFeature = ({children}: {children: React.ReactNode}) => {
  return (
    <div className="account-page">
      <div className="main-wrapper">
        {children}
      </div>
    </div>
  );
};

export default AuthFeature;
