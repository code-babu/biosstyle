import React from "react";

interface JsonLdScriptProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
  id?: string;
}

/**
 * Server-safe component to inject Schema.org JSON-LD structured data into the HTML head/body.
 */
export const JsonLdScript: React.FC<JsonLdScriptProps> = ({ data, id }) => {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
};
