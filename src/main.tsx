import "./ui/app.css";
import "./ui/photos.css";
import "@osdk/react-components/styles.css";
import "@awai/ui/style.css";
import "../vendor/awai-ui/kotoba-client-consent.css";
import "./styles/shashin.css";
import { App, SHASHIN_REASONS } from "./App";
import { startApp } from "./osdk/startApp";

void startApp("network.awai.shashin", App, SHASHIN_REASONS);
