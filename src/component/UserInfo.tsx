import React from "react";

const UserInfo: React.FC = () => {
  const user = {
    name: "Nguyen Van A",
    Male:"Male",
    Date: "06/03/2024",
    email: "nva@gmail.com",
    address: "Thanh Xuân, Hà Nội"
  };

  return (
    <div>
      <h1>Thong tin ca nhan</h1>
      <ul>
        <li>Họ và tên: <strong>{user.name}</strong></li>
        <li>Giới tính: <strong>{user.Male}</strong></li>
        <li>Ngày sinh: <strong>{user.Date}</strong></li>
        <li>Email: <strong>{user.email}</strong></li>
        <li>Địa chỉ: <strong>{user.address}</strong></li>
      </ul>
    </div>
  );
};

export default UserInfo;
