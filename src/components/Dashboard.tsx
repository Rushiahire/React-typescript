import { lazy, useCallback, useState } from "react";
import Form from "./Form";
import Modal from "./Modal";

const Table = lazy(() => import("./Table"));

interface Row {
  title: string;
  description: string;
}

const Dashboard = () => {
  const [tableState, setTableState] = useState<{
    action: boolean;
    data: Row[];
  }>({
    action: false,
    data: [],
  });
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const addTableData = useCallback((formData: Row) => {
    // Prevent empty fields
    if (!formData.title.trim()) {
      return; // you can also show an error here
    }
    setTableState((prev) => ({
      action: true,
      data: [...prev.data, formData],
    }));
  }, []);

  const deleteRow = (index: number) => {
    setTableState((prev) => ({
      ...prev,
      data: prev.data.filter((_, i) => i !== index),
    }));
  };

  const handleUpdateBtn = (index: number) => {
    setEditIndex(index);
    setIsModalOpen(true);
  };

  const handleSaveUpdate = (updated: Row) => {
    if (editIndex === null) return;

    const updatedList = [...tableState?.data];
    updatedList[editIndex] = updated;
    setTableState((prev) => ({
      ...prev,
      data: updatedList,
    }));
    setIsModalOpen(false);
    setEditIndex(null);
  };

  console.log({ addTableData });
  return (
    <>
      <Form addTableData={addTableData} />
      {tableState.action && (
        <Table
          tableData={tableState.data}
          deleteRow={deleteRow}
          handleUpdateBtn={handleUpdateBtn}
        />
      )}

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <h3>Edit Item</h3>

          <Form
            initialValues={tableState?.data[editIndex!]}
            onSubmit={handleSaveUpdate}
            addTableData={addTableData}
          />
        </Modal>
      )}
    </>
  );
};

export default Dashboard;
