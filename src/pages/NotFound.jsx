function NotFound() {
    return (
        <section
            style={{
                minHeight: "80vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
            }}
        >
            <h1 style={{ fontSize: "80px" }}>
                404
            </h1>

            <h2>Page Not Found</h2>

            <p>
                Sorry, the page you are looking for doesn't exist.
            </p>
        </section>
    );
}

export default NotFound;