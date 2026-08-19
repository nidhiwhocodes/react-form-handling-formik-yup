
// import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

function App() {
 
  
  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email format").required("Required"),
    password: Yup.string().min(6, "Password must be at least 6 characters").required("Required"),
  });

  const initialValues = {
    email: "",
    password: "",
  };

  // Hint: Create an onSubmit function that logs form values to the console when submitted
  const onSubmit = (values) => {
    console.log(values);
  };

  return (
    <div>
      <h1>Simple Login Form</h1>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {() => (
          <Form>
            {/* Email Field */}
            <div>
              <label htmlFor="email">Email</label>
              <Field type="email" id="email" name="email" />
              {/* Hint: Display ErrorMessage for email if validation fails */}
              <ErrorMessage name="email" component="div" />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password">Password</label>
              <Field type="password" id="password" name="password" />
              {/* Hint: Display ErrorMessage for password if validation fails */}
              <ErrorMessage name="password" component="div" />
            </div>

           
            <button type="submit">Submit</button> 
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default App;
