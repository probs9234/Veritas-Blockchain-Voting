import './globals.css';

export const metadata = {
    title: 'Veritas - Tamper-Proof Zero-Knowledge Voting',
    description: 'Anonymous, verifiable, and secure electronic voting built on Ethereum and zk-SNARKs.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <div className="blobs">
                    <div className="blob blob-1"></div>
                    <div className="blob blob-2"></div>
                </div>
                <main className="main-content">
                    {children}
                </main>
            </body>
        </html>
    );
}
