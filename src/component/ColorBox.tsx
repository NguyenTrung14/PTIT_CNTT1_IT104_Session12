import React from "react";

const ColorBox: React.FC = () => {

  return (
    <div style={{display:"flex", justifyContent:"space-between", width:"700px",height:"200px"}}>
      <div style={{width:"200px", backgroundColor:"red", display:"flex" , justifyContent:"center", alignItems:"center"}}>
        Box1
      </div>
      <div style={{width:"200px", backgroundColor:"blue", display:"flex" , justifyContent:"center", alignItems:"center"}}>
        Box2
      </div>
      <div style={{width:"200px", backgroundColor:"green", display:"flex" , justifyContent:"center", alignItems:"center"}}>
        Box3
      </div>
    </div>
  );
};

export default ColorBox;
