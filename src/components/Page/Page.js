import { useEffect, useState } from "react";
import { postRequest } from "../../api/requests";
import toast from "react-hot-toast";
import {
  FiClock,
  FiEdit,
  FiGrid,
  FiList,
  FiPlus,
  FiTrash,
} from "react-icons/fi";
import Popup from "../Popup/Popup";
import Form from "../Form/Form";
import TextInput from "../Inputs/TextInput";
import Button from "../Button/Button";

import DataTable from "../DataTable/DataTable";
import "./Page.scss";
import SelectInput from "../Inputs/Select";

export default function Page({
  page_title,
  add_inputs,
  get_route,
  submit_route,
  update_route,
  delete_route,
  unit_name,
  search_cols_fields,
  card_fields,
  table_cols,
  custom_filters,
}) {
  const [original_data, set_original_data] = useState(null);
  const [filtered_data, set_filtered_data] = useState([]);

  const [data_loading, set_data_loading] = useState(false);
  const [loading_error, set_loading_error] = useState();

  const [add_popup_show, set_add_popup_show] = useState();
  const [loading_submit, set_loading_submit] = useState(false);
  const [error_submit, set_error_submit] = useState();

  const [view_mode, set_view_mode] = useState("cards");
  const [search_term, set_search_term] = useState("");
  const [filterValues, setFilterValues] = useState(
    () =>
      custom_filters?.reduce((acc, f) => {
        acc[f.field] = "";
        return acc;
      }, {}) || {}
  );

  const [delete_popup_row, set_delete_popup_row] = useState();
  const [edit_popup_row, set_edit_popup_row] = useState();

  const get_data = async () => {
    set_loading_error();
    set_original_data([]);
    set_data_loading(true);
    try {
      const res = await postRequest({
        route: get_route,
        body: {},
      });

      if (res && res.length > 0) {
        set_original_data(res);
      }
    } catch (ex) {
      const err = `Error loading ${page_title}`;
      console.error(err, " the error: ", ex);
      toast.error(err);
      set_loading_error(err);
    } finally {
      set_data_loading(false);
    }
  };

  useEffect(() => {
    get_data();
  }, []);

  const submitData = async (vals) => {
    set_loading_submit(true);
    set_error_submit();
    try {
      const r = await postRequest({
        route: submit_route,
        body: { ...vals },
      });
      if (r) {
        toast.success("Inserted successfully");
        get_data();
        set_add_popup_show(false);
      }
    } catch (ex) {
      const err = `Error creating new ${unit_name}`;

      set_error_submit(err);
      toast.error(err);
      console.error("Error submiting  ", page_title, " ex: ", ex);
    } finally {
      set_loading_submit(false);
    }
  };
  const updateData = async (vals) => {
    set_loading_submit(true);
    set_error_submit();
    try {
      const r = await postRequest({
        route: update_route,
        body: { ...vals },
      });
      if (r) {
        toast.success("Updated successfully");
        get_data();
        set_edit_popup_row(null);
      }
    } catch (ex) {
      const err = `Error updating ${unit_name}`;

      set_error_submit(err);
      toast.error(err);
      console.error("Error updating  ", unit_name, " : ", ex);
    } finally {
      set_loading_submit(false);
    }
  };
  const deleteData = async (vals) => {
    set_loading_submit(true);
    set_error_submit();
    try {
      const r = await postRequest({
        route: delete_route,
        body: { ...vals },
      });
      if (r) {
        toast.success("Deleted successfully");
        get_data();
        set_delete_popup_row(null);
      }
    } catch (ex) {
      const err = `Error deleting ${unit_name}`;

      set_error_submit(err);
      toast.error(err);
      console.error("Error deleting  ", unit_name, " : ", ex);
    } finally {
      set_loading_submit(false);
    }
  };

  useEffect(() => {
    if (!original_data) return;

    let filtered = [...original_data];

    Object.entries(filterValues).forEach(([field, value]) => {
        console.log("custom filter value: " , value);
        console.log("custom filter field: " , field);
        if (value !== "" && value != null) {
        filtered = filtered.filter(
          (item) => String(item[field]) === String(value)
        );
      }
    });

    if (search_term) {
      filtered = filtered.filter((item) =>
        search_cols_fields.some((col) => {
          const val = item[col];
          if (val === null || val === undefined) return false;
          return String(val).toLowerCase().includes(search_term.toLowerCase());
        })
      );
    }

    set_filtered_data(filtered);
  }, [original_data, search_term, search_cols_fields, filterValues]);

  const PageControls = () => {
    return (
      <div className="controls">
        <TextInput
          type="text"
          placeholder="Search notes..."
          value={search_term}
          onChange={set_search_term}
          cls_root="text_filter"
          label={"Search"}
        />

        {custom_filters?.map((f) => (
          <SelectInput
            key={f.field}
            cls_root="select_filter"
            label={f.label}
            options={f.options}
            value={filterValues[f.field]}
            onChange={(val) =>
              setFilterValues((prev) => ({ ...prev, [f.field]: val }))
            }
          />
        ))}

        <div className="view_toggle">
          <Button
            btnClass={view_mode === "cards" ? "active" : ""}
            onClick={() => set_view_mode("cards")}
            variant="basic"
          >
            <FiGrid />
          </Button>
          <Button
            btnClass={view_mode === "table" ? "active" : ""}
            onClick={() => set_view_mode("table")}
            variant="basic"
          >
            <FiList />
          </Button>
        </div>
        <Button btnClass="add" onClick={() => set_add_popup_show(true)}>
          <FiPlus /> New {unit_name}
        </Button>
      </div>
    );
  };

  const Cards = () => {
    return (
      <div className="cards">
        {filtered_data &&
          filtered_data.map((row) => (
            <div className="card">
              <div className="pill_container">
                {card_fields
                  .filter((ele) => ele.pill)
                  .map((ele) => (
                    <div key={`pill_${ele.field}`} className="pill">
                      {ele.icon} {row[ele.field]}
                    </div>
                  ))}
              </div>

              {card_fields
                .filter((ele) => !ele.pill)
                .map((ele) => (
                  <p className="content"> {row[ele.field]} </p>
                ))}

              <div className="card_footer">
                <Button
                  variant="thirdy"
                  onClick={() => set_edit_popup_row(row)}
                >
                  <FiEdit /> Edit
                </Button>
                <Button
                  variant="thirdy"
                  onClick={() => set_delete_popup_row(row)}
                >
                  <FiTrash /> Delete
                </Button>
              </div>
            </div>
          ))}
        <div className="card add_card" onClick={() => set_add_popup_show(true)}>
          <FiPlus />
        </div>
      </div>
    );
  };
  const Table = () => {
    return (
      <DataTable
        columns={table_cols}
        data={filtered_data}
        actions={[
          {
            key: "edit",
            icon: <FiEdit />,
            class: "btn-edit",
            onClick: (note) => set_edit_popup_row(note),
          },
          {
            key: "delete",
            icon: <FiTrash />,
            class: "btn-delete",
            onClick: (note) => set_delete_popup_row(note),
          },
        ]}
      />
    );
  };

  const AddPopup = () => {
    return (
      <Popup
        title={`Add a ${unit_name}`}
        isVisible={add_popup_show}
        closePopup={() => set_add_popup_show(false)}
      >
        <Form
          inputs={add_inputs}
          submit={(v) => submitData(v)}
          loading_submit={loading_submit}
          error_submit={error_submit}
        />
      </Popup>
    );
  };

  const UpdatePopup = () => {
    return (
      <Popup
        title={`Update a ${unit_name}`}
        isVisible={edit_popup_row != null}
        closePopup={() => set_edit_popup_row(null)}
      >
        <Form
          inputs={
            edit_popup_row
              ? add_inputs.map((inp) => ({
                  ...inp,
                  default_value: edit_popup_row[inp.model],
                }))
              : []
          }
          submit={(v) => updateData(v)}
          loading_submit={loading_submit}
          error_submit={error_submit}
        />
      </Popup>
    );
  };
  const DeletePopup = () => {
    return (
      <Popup
        title={`Delete a ${unit_name}`}
        isVisible={delete_popup_row != null}
        closePopup={() => set_delete_popup_row(null)}
      >
        <p> Are you sure you want to delete the note type </p>

        <div className="d-flex">
          <Button
            variant="secondary"
            onClick={() => deleteData(delete_popup_row)}
          >
            Yes, delete
          </Button>
          <Button variant="basic" onClick={() => set_delete_popup_row(null)}>
            No, cancel
          </Button>
        </div>
      </Popup>
    );
  };

  return (
    <div className="page_root">
      <h2 className="title"> Notes types </h2>
      <div className="header">
        <PageControls />
      </div>

      {loading_error ? (
        <p className="error_note"> {loading_error} </p>
      ) : data_loading ? (
        <div className="spinner"></div>
      ) : view_mode === "cards" ? (
        <Cards />
      ) : (
        <Table />
      )}

      <AddPopup />
      <UpdatePopup />
      <DeletePopup />
    </div>
  );
}
