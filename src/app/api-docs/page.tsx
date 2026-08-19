"use client";
import { useEffect, useState } from "react";
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

export default function ApiDocsPage() {
  const [spec, setSpec] = useState(null);

  useEffect(() => {
    fetch("/api/docs").then(r => r.json()).then(setSpec);
  }, []);

  if (!spec) {
    return (
      <div className="flex items-center justify-center min-h-screen text-white">
        Loading docs...
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <SwaggerUI spec={spec} />
    </div>
  );
}
