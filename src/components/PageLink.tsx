import { Link, type LinkProps } from "react-router-dom";

export function PageLink({ to, ...props }: Omit<LinkProps, "to" | "reloadDocument"> & { to: string }) {
  const pathEnd = to.search(/[?#]/);
  const path = pathEnd < 0 ? to : to.slice(0, pathEnd);
  const suffix = pathEnd < 0 ? "" : to.slice(pathEnd);
  return <Link {...props} to={`${path.endsWith("/") ? path : path + "/"}${suffix}`} reloadDocument />;
}
