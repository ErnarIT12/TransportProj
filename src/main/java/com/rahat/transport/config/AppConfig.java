package com.rahat.transport.config;

public class AppConfig {

    private final String dbUrl;
    private final String dbUser;
    private final String dbPassword;
    private final int port;

    public AppConfig(String dbUrl, String dbUser, String dbPassword, int port) {
        this.dbUrl = dbUrl;
        this.dbUser = dbUser;
        this.dbPassword = dbPassword;
        this.port = port;
    }

    public static AppConfig fromEnv() {
        String url = System.getenv().getOrDefault("DB_URL",
                "jdbc:postgresql://localhost:5432/transport_db");
        String user = System.getenv().getOrDefault("DB_USER", "postgres");
        String password = System.getenv().getOrDefault("DB_PASSWORD", "hinifi51");
        int port = Integer.parseInt(System.getenv().getOrDefault("APP_PORT", "8080"));
        return new AppConfig(url, user, password, port);
    }

    public String getDbUrl() {
        return dbUrl;
    }

    public String getDbUser() {
        return dbUser;
    }

    public String getDbPassword() {
        return dbPassword;
    }

    public int getPort() {
        return port;
    }
}
