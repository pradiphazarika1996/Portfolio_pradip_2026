import ReduxProvider from "@/redux/providers";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { App, ConfigProvider, theme as antdTheme } from "antd";
import type { Metadata } from "next";
import "../styles/antd-overrides.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "",
  description: "",
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const darkMode = false;
  return (
    <html lang="en">
      <body>
        <AntdRegistry>
          <ConfigProvider
            theme={{
              algorithm: darkMode
                ? antdTheme.darkAlgorithm
                : antdTheme.defaultAlgorithm,
              token: {},
            }}
          >
            <ReduxProvider>
              <App>{children}</App>
            </ReduxProvider>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
