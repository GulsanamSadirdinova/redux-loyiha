import { createSlice } from "@reduxjs/toolkit";

const defaultImg = "https://i.pravatar.cc/100"; 

const initialState = {
  list: [
    {
      id: 1,
      img: defaultImg,
      name: "Karthi Madesh",
      email: "karthi.madesh@gmail.com",
      phone: "+998901234567",
      enroll: "ENR001",
      date: "2025-10-27",
    },
    {
      id: 2,
      img: defaultImg,
      name: "Layla Noor",
      email: "layla.noor@gmail.com",
      phone: "+998909876543",
      enroll: "ENR002",
      date: "2025-10-27",
    },
     {
      id: 3,
      img: defaultImg,
      name: "Nodir",
      email: "nodir.noor@gmail.com",
      phone: "+998949970543",
      enroll: "ENR03",
      date: "2025-21-07",
    },
     {
      id: 4,
      img: defaultImg,
      name: "Omina",
      email: "layla.noor@gmail.com",
      phone: "+998909876543",
      enroll: "ENR007",
      date: "2025-10-02",
    },
     {
      id: 5,
      img: defaultImg,
      name: "Ali",
      email: "ali.noor@gmail.com",
      phone: "+998909876883",
      enroll: "ENR008",
      date: "2025-10-27",
    },
     {
      id: 6,
      img: defaultImg,
      name: "Charos",
      email: "charos.noor@gmail.com",
      phone: "+998909566543",
      enroll: "ENR002",
      date: "2023-10-27",
    },
     {
      id: 7,
      img: defaultImg,
      name: "Layla Noor",
      email: "layla.noor@gmail.com",
      phone: "+998909876543",
      enroll: "ENR002",
      date: "2025-10-27",
    },
     {
      id: 8,
      img: defaultImg,
      name: "Madina",
      email: "madina.noor@gmail.com",
      phone: "+998909876543",
      enroll: "ENR002",
      date: "2022-23-07",
    },
  ],
};

const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    addStudent: (state, action) => {
      state.list.push(action.payload);
    },
    deleteStudent: (state, action) => {
      state.list = state.list.filter((s) => s.id !== action.payload);
    },
    updateStudent: (state, action) => {
      const index = state.list.findIndex((s) => s.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
  },
});

export const { addStudent, deleteStudent, updateStudent } = studentSlice.actions;
export default studentSlice.reducer
