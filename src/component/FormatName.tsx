import React from "react";


const user={
    firstName:"Nguyen Van",
    lastName:"Nam"
};

const formatName = (user: { firstName: string; lastName: string }): string => {
  return `${user.firstName} ${user.lastName}`;
};
const FormatName: React.FC = () => {

  return (
    <div>
      <h3>Ho va ten: {formatName(user)}</h3>
    </div>
  );
};

export default FormatName;
