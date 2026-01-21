import { MDXProvider } from "@mdx-js/react";
import { MyHighlight } from "./style";

const components = {
  MyHighlight,
};

export function MDXWrapper({ children }: { children: React.ReactNode }) {
  return <MDXProvider components={components}>{children}</MDXProvider>;
}
