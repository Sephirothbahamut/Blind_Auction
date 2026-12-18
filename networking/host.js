await import("./common.js");



export class networking_host_t
	{
	constructor(connection_link_box, module_error, messages_evaluator)
		{
		this.connection_link_box         = connection_link_box;
		this.module_error                = module_error;
		this.messages_evaluator = messages_evaluator;
			
		this.peer = null;
		this.clients = new Map();
		}
		
	async initialize()
		{
		if (this.peer) { this.peer.destroy(); }
		this.clients.clear();
	
		this.peer = new window.Peer();
	
		this.peer.on("open", (id) => 
			{
			const url = new URL("../client/client_init.html", window.location.href);
			url.searchParams.set("host", id);
			connection_link_box.value = url.toString();
			});
			
		this.peer.on("connection", (connection) => 
			{
			console.log("someone connected");
			
			const client = 
				{
				connection,
				data: {}
				};
	
			// The this.peer ID is the map key; the value stores the connection
			// and any custom data you want to associate with this client.
			this.clients.set(connection.peer, client);
	
			connection.on("data", (data) => this.messages_evaluator.call(data));
			connection.on("close", () => 
				{
				console.log("someone disconnected");
			
				// Avoid deleting a newer connection if this client reconnects.
				if (this.clients.get(connection.peer) === client) 
					{
					this.clients.delete(connection.peer);
					}
				});
			connection.on("error", (error) => this.module_error.append("Connection error: " + error.message));
			});
	
		this.peer.on("error", (error) => this.module_error.append("this.peer error: " + error.message));
		}
		
	send_to_clients(packet)
		{
		console.log("Sending stuff");
		for (const client of this.clients.values()) 
			{
			if (client.connection.open) 
				{
				client.connection.send(packet);
				}
			}
		}
	};