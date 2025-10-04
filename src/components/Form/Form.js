import React, { useEffect, useMemo, useState } from "react";
import TextInput from "../Inputs/TextInput";
import TextArea from "../Inputs/TextArea";
import SelectInput from "../Inputs/Select";
import Button from "../Button/Button";

const Form = ({ inputs = [], submit, loading_submit, error_submit }) => {
  const [values, set_values] = useState({});
  const [touched, set_touched] = useState({});

  useEffect(() => {
    const initial = {};
    inputs.forEach((ele) => {
      initial[ele.model] = ele.default_value || "";
    });
    set_values(initial);
    set_touched({});
  }, [inputs]);

  const inp_change_val = (model, new_val) => {
    set_values((prev) => ({
      ...prev,
      [model]: new_val,
    }));

    const inp = inputs.find((ele) => ele.model === model);
    if (inp?.change) inp.change(new_val);
  };
  const inp_blur = (model) => {
    set_touched((prev) => ({ ...prev, [model]: true }));
  };

  const is_valid = useMemo(() => {
    return inputs.every((inp) => {
      if (inp.hide) return true;
      if(!inp.required) return true;
      const val = values[inp.model];

      if(val === null || val === undefined) return false;

      if(typeof val === "string" && val.trim() === '') return false;
      if(typeof val === "number" && isNaN(val)) return false;
      if (inp.error) return false;
      return true;
    });
  }, [inputs, values]);

  return (
    <form className="form_root">
      {inputs
        .filter((ele) => !ele.hide)
        .map((input, idx) => {
          const { model, type, label, options, error, width, rows, required } =
            input;
          const val = values[model];
          const showRequiredError = required && touched[model] && !val?.trim();

          const inp_props_base = {
            label,
            value: val,
            onChange: (val) => inp_change_val(model, val),
            onBlur: () => inp_blur(model),
            error: error || (showRequiredError ? "This field is required" : ""),
            width,
            required,
          };

          switch (type) {
            case "text":
            case "number":
              return <TextInput key={idx} type={type} {...inp_props_base} />;
            case "textarea":
              return <TextArea key={idx} rows={rows} {...inp_props_base} />;
            case "select":
              return <SelectInput key={idx} options={options} {...inp_props_base} />;
            default:
              return null;
          }
        })}
      <Button
        onClick={() => submit(values)}
        loading={loading_submit}
        disabled={!is_valid || loading_submit}
      >
        Save 
      </Button>
      {error_submit && <p className="error_note">{error_submit}</p>}
    </form>
  );
};

export default Form;
