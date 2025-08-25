'use client'

import { Provider } from 'react-redux';
import store from './_redux/store';

import "../styles/globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        
      >
        <Provider store={store}>
          {children}
        </Provider>
      </body>
    </html>
  );
}
