

module.exports = {
    resolve: {
        fallback: {
        "fs": false,
        "tls": false,
        "net": false,
        "http": require.resolve("stream-http"),
        "https": false,
        "zlib": require.resolve("browserify-zlib") ,
        "path": require.resolve("path-browserify"),
        "stream": false,
        "util": require.resolve("util/"),
        "crypto": require.resolve("crypto-browserify")
    }

}

}