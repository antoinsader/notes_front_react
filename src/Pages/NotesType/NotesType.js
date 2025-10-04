import { useEffect, useState } from "react";
import "./NotesType.scss";
import Page from "../../components/Page/Page";
import { FiClock } from "react-icons/fi";

export default function NotesTypeHome() {
  const page_props = {
    add_inputs: [
      {
        type: "text",
        hide: true,
        model: "note_type_id",
      },
      {
        type: "text",
        label: "Note type",
        model: "note_type_title",
        width: "90%",
        required: true,
      },
    ],
    get_route: "note_type/get_all",
    submit_route: "note_type/insert",
    update_route: "note_type/update",
    delete_route: "note_type/delete",
    unit_name: "note type",
    page_title: "note types",
    search_cols_fields: ["note_type_title"],
    card_fields: [
      {
        field: "created_at",
        pill: true,
        icon: <FiClock />,
      },
      {
        field: "note_type_title",
      },
    ],
    table_cols: [{ field: "note_type_title", label: "Note type" }],
  };

  return (
    <div className="notes_home_root">
      <Page {...page_props} />
    </div>
  );
}
