"use client";

import * as React from "react";

import { Viewer, Worker } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";

const PDFComponent = (props: { url: string }) => {
  // Configura el plugin de layout por defecto
  const defaultLayoutPluginInstance = defaultLayoutPlugin();
  return (
    <div className="flex justify-center p-10">
      <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
        <div
          className=" h-2/3 w-2/3"
          style={{
            border: "1px solid rgba(0, 0, 0, 0.3)",
          }}
        >
          <Viewer fileUrl={props.url} plugins={[defaultLayoutPluginInstance]} />
        </div>
      </Worker>
    </div>
  );
};

export default PDFComponent;
