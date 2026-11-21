import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: (props) => <h2 className="mt-10 text-2xl font-black text-gray-900" {...props} />,
    p: (props) => <p className="leading-relaxed" {...props} />,
    ...components,
  };
}
