import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import "./Home.scss";

import Section from "../../components/Section/Section";

export default function Home() {
  return (
    <div className="home_root">
      <Section title={"Home section 1"} section_key="section_home">
        <p> This is your home page</p>
      </Section>
    </div>
  );
}
