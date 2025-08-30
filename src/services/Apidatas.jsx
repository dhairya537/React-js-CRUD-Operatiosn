import axios from "axios";
const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com/",
});

export const getpostdata = () => {
  return api.get("/posts");
};

export const deletedata = (id) => {
  return api.delete(`/posts/${id}`);
};

export const createdata = (post) => {
  return api.post("/posts", post);
};

export const updateapi = (id, post) => {
  return api.put(`/posts/${id}`, post);
};

// echo "# React-js-CRUD-Operatiosn" >> README.md
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/dhairya537/React-js-CRUD-Operatiosn.git
// git push -u origin main