import { Pages } from "./enum";
import { showEmailButton, showManagementButton } from "../../../../../roles/rules/pages";

export const links = Object.freeze([
  {
    title: Pages.MANAGEMENT,
    link: "http://ds.kpfu.ru/wp-admin/",
    permission: showManagementButton,
  },
  {
    title: Pages.EMAIL,
    link: "https://ex.kpfu.ru",
    permission: showEmailButton,
  },
]);
