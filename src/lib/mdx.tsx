import type { ComponentPropsWithoutRef } from "react";
import * as runtime from "react/jsx-runtime";
import Link from "next/link";
import { evaluateSync } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";

/* Links inside articles: internal ones use the router, external ones open safely. */
function A({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  const external = /^https?:\/\//.test(href);
  return (
    <a href={href} {...(external ? { rel: "noopener" } : {})} {...rest}>
      {children}
    </a>
  );
}

const components = { a: A };

/** Turns the body of a content file into React. Runs at build time only. */
export function Mdx({ source }: { source: string }) {
  if (!source) return null;
  const { default: Content } = evaluateSync(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
  });
  return <Content components={components} />;
}
