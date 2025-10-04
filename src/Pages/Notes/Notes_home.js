import { useEffect, useState } from "react";
import { postRequest } from "../../api/requests";
import toast from "react-hot-toast";
import { FiClock, FiTag } from "react-icons/fi";
import "./Notes.scss";
import Page from "../../components/Page/Page";

export default function NotesHome() {
  const [note_types, set_note_types] = useState([]);
  const [page_props, set_page_props] = useState({});

  const get_note_types = async () => {
    try {
      const res = await postRequest({
        route: "note_type/get_all",
        body: {},
      });
      if (res && res.length > 0) {
        set_note_types(
          res.map((ele) => ({
            id: ele.note_type_id,
            label: ele.note_type_title,
          }))
        );
      }
    } catch (ex) {
      console.error("Error loading note types");
      toast.error("Error loading note types");
    }
  };

  useEffect(() => {
    get_note_types();
  }, []);
  useEffect(() => {
    if (!note_types) return;
    const _page_props = {
      add_inputs: [
        {
          type: "text",
          hide: true,
          model: "note_id",
        },
        {
          type: "select",
          label: "Note type",
          model: "note_type_id",
          width: "90%",
          options: note_types,
          required: true,
        },
        {
          type: "textarea",
          label: "Note content",
          model: "content",
          width: "90%",
          rows: 5,
          required: true,
        },
      ],
      get_route: "notes/get_all",
      submit_route: "notes/insert",
      update_route: "notes/update",
      delete_route: "notes/delete",
      unit_name: "note",
      page_title: "Notes",
      search_cols_fields: ["content"],
      custom_filters: [
        { field: "note_type_id", label: "note type", options: note_types },
      ],

      card_fields: [
        {
          field: "note_type_title",
          pill: true,
          icon: <FiTag />,
        },
        {
          field: "created_at",
          pill: true,
          icon: <FiClock />,
        },
        {
          field: "content",
        },
      ],
      table_cols: [
        { field: "note_type_title", label: "Note type" },
        { field: "content", label: "Note content" },
      ],
    };
    set_page_props(_page_props);
  }, [note_types]);
  return (
    <div className="notes_home_root">
      {Object.entries(page_props).length === 0 ? (
        <div className="spinner"> </div>
      ) : (
        <Page {...page_props} />
      )}
    </div>
  );
}
