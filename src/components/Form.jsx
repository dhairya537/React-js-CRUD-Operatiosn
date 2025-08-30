import { useEffect, useState } from "react";
import "../App.css";
import { createdata, updateapi } from "../services/Apidatas";
function Form({ data, setdata, updateapidata, setupdateapidata }) {
  const [adddata, setadddata] = useState({
    title: "",
    body: "",
  });

  useEffect(() => {
    updateapidata &&
      setadddata({
        title: updateapidata.title || "",
        body: updateapidata.body || "",
      });
  }, [updateapidata]);

  const handleformdata = (e) => {
    const { name, value } = e.target;
    setadddata((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const upadtepostdata = async () => {
    try {
      const res = await updateapi(updateapidata.id, adddata);
      setdata((prev) => {
        return prev.map((val) => {
          return val.id === res.data.id ? res.data : val;
        });
      });
      setadddata({ title: "", body: "" });
      setupdateapidata({});
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };

  const handleform = async (e) => {
    e.preventDefault();
    let action = e.nativeEvent.submitter.value;

    try {
      if (action == "Add") {
        const res = await createdata(adddata);
        console.log(res);
        if (res.status == 201) {
          setdata([...data, res.data]);
          alert("your data is added in api");
          setadddata({ title: "", body: "" });
        } else {
          console.log("something is worng", res.status);
        }
      } else if (action == "Update") {
        upadtepostdata();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <form
        onSubmit={handleform}
        style={{
          margin: "50px",
          padding: "30px",
          border: "1px solid black",
          borderRadius: "5px",
        }}
      >
        <label htmlFor="title">Title</label>
        <input
          className="title"
          type="text"
          placeholder="enter a title"
          name="title"
          id="title"
          value={adddata.title}
          onChange={handleformdata}
        />
        <label htmlFor="body">Body</label>
        <input
          className="body"
          type="text"
          placeholder="enter a body"
          name="body"
          id="body"
          value={adddata.body}
          onChange={handleformdata}
        />
        <button
          style={{
            padding: "5px",
            width: "60px",
            backgroundColor: "lightblue",
            color: "black",
            border: "none",
            outline: "none",
            borderRadius: "20px",
            marginRight: "20px",
            textTransform: "capitalize",
            marginTop: "20px",
            fontWeight: "bold",
          }}
          type="submit"
          value={Object.keys(updateapidata).length === 0 ? "Add" : "Update"}
        >
          {Object.keys(updateapidata).length === 0 ? "Add" : "Update"}
        </button>
      </form>
    </>
  );
}

export default Form;
