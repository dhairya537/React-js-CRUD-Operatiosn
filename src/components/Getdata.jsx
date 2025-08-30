import { useEffect, useState } from "react";
import { deletedata, getpostdata } from "../services/Apidatas";
import Form from "./Form";

function Getdata() {
  const [data, setdata] = useState([]);
  const [updateapidata, setupdateapidata] = useState({});
  const getapidata = async () => {
    try {
      const res = await getpostdata();
      console.log(res);
      setdata(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getapidata();
  }, []);

  const handledeletedata = async (id) => {
    try {
      const res = await deletedata(id);
      console.log(res);
      if (res.status == 200) {
        let newdeletedata = data.filter((val) => val.id !== id);
        setdata(newdeletedata);
        alert("data is delete from api");
      } else {
        console.log("sorry its failed to delete data form api", res.statusText);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleupadtedata = (val) => {
    setupdateapidata(val);
  };

  return (
    <>
      <section
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Form
          data={data}
          setdata={setdata}
          updateapidata={updateapidata}
          setupdateapidata={setupdateapidata}
        />
      </section>
      <h2
        style={{
          textAlign: "center",
          textTransform: "capitalize",
          fontSize: "30px",
          textDecoration: "overline",
        }}
      >
        crud operations
      </h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-evenly",
          alignItems: "center",
        }}
      >
        {data.map((val) => {
          return (
            <div
              style={{
                backgroundColor: "green",
                width: "300px",
                padding: "20px",
                border: "2px  solid  black",
                margin: "20px",
                borderRadius: "10px",
                textTransform: "capitalize",
                color: "wheat",
              }}
              key={val.id}
            >
              <h3>id : {val.id}</h3>
              <h4>{val.title}</h4>
              <p>{val.body}</p>
              <button
                onClick={() => handleupadtedata(val)}
                style={{
                  padding: "5px",
                  width: "60px",
                  backgroundColor: "royalblue",
                  color: "wheat",
                  border: "none",
                  outline: "none",
                  borderRadius: "20px",
                  marginRight: "20px",
                  marginTop: "20px",
                }}
              >
                edit
              </button>
              <button
                onClick={() => handledeletedata(val.id)}
                style={{
                  padding: "5px",
                  width: "60px",
                  backgroundColor: "red",
                  color: "wheat",
                  border: "none",
                  outline: "none",
                  borderRadius: "20px",
                  marginRight: "20px",
                  textTransform: "capitalize",
                  marginTop: "20px",
                }}
              >
                delete
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Getdata;
