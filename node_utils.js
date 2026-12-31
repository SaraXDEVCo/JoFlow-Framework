// SaraX Dev Co — JoFlow-Framework Node Utilities
const fs = require("fs");
const path = require("path");
const dns = require("dns");
const redis = require("@redis/client");

const framework_root = process.env.JOFLOW_ROOT
	? path.resolve(process.env.JOFLOW_ROOT)
	: path.resolve(__dirname, "..", "..");

// Prefer IPv4 loopback on local dev hosts where IPv6 resolution can stall.
dns.setDefaultResultOrder("ipv4first");

function get_conf() {
	const conf = {
		realtime_port: 9000,
	};

	const read_config = (file_path) => {
		const full_path = path.resolve(framework_root, file_path);

		if (!fs.existsSync(full_path)) return;

		const parsed = JSON.parse(fs.readFileSync(full_path, "utf8"));
		for (const [key, value] of Object.entries(parsed)) {
			if (value !== undefined && value !== null && value !== "") {
				conf[key] = value;
			}
		}
	};

	read_config("config.json");
	read_config("src/Hosts/JoFlow.Web/appsettings.json");

	if (process.env.JOFLOW_TENANT) {
		conf.default_tenant = process.env.JOFLOW_TENANT;
	}
	if (process.env.JOFLOW_REDIS_CACHE) {
		conf.redis_cache = process.env.JOFLOW_REDIS_CACHE;
	}
	if (process.env.JOFLOW_REDIS_QUEUE) {
		conf.redis_queue = process.env.JOFLOW_REDIS_QUEUE;
	}
	if (process.env.JOFLOW_REALTIME_PORT) {
		conf.realtime_port = Number(process.env.JOFLOW_REALTIME_PORT);
	}
	if (process.env.JOFLOW_REALTIME_UDS) {
		conf.realtime_uds = process.env.JOFLOW_REALTIME_UDS;
	}

	return conf;
}

function get_redis_subscriber(kind = "redis_queue", options = {}) {
	const conf = get_conf();
	const conn_str = conf[kind];

	if (conn_str && conn_str.startsWith("unix://")) {
		return redis.createClient({
			...options,
			socket: { ...options.socket, path: conn_str.replace("unix://", "") },
		});
	}

	return redis.createClient({ url: conn_str, ...options });
}

module.exports = {
	get_conf,
	get_redis_subscriber,
};
