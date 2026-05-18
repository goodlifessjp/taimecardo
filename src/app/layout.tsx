export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ja"><body style={{maxWidth:900,margin:"0 auto",padding:16,fontFamily:"sans-serif"}}>{children}</body></html>;
}
