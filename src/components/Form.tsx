import React, {
  memo,
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import "../styles/form.css";

interface FormValues {
  title: string;
  description: string;
}

interface FormProps {
  initialValues?: FormValues;
  onSubmit?: (values: FormValues) => void;
  addTableData: (data: FormValues) => void;
}

const Form: React.FC<FormProps> = ({
  initialValues,
  onSubmit,
  addTableData,
}) => {
  const [formValues, setFormValues] = useState<FormValues>({
    title: "",
    description: "",
  });

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    if (initialValues) {
      setFormValues(initialValues);
    }
  }, [initialValues]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formValues);
      return;
    }
    setFormValues({ title: "", description: "" });
    addTableData(formValues);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title">Title</label>
        <input
          name="title"
          id="title"
          value={formValues.title}
          onChange={handleInputChange}
        />
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          rows={3}
          name="description"
          id="description"
          value={formValues.description}
          onChange={handleInputChange}
        />
      </div>

      <button type="submit">{initialValues ? "Save" : "Add"}</button>
    </form>
  );
};

export default memo(Form);
