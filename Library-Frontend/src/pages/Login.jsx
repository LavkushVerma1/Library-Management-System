} catch (err) {

    if (err.response) {
        setError(
            err.response.data?.message ||
            err.response.data?.error ||
            "Invalid email or password"
        );
    } else {
        setError(err.message || "Cannot reach server. Is the backend running?");
    }

} finally {
    setLoading(false);
}