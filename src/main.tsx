import "./ui/app.css";
import "./ui/photos.css";
import { App, SHASHIN_REASONS } from "./App";
import { startApp } from "./osdk/startApp";

void startApp("network.awai.shashin", App, SHASHIN_REASONS);
