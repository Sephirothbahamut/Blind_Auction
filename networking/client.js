await import("./common.js");


export class networking_client_t
	{
	constructor(host_id, module_error, messages_evaluator)
		{
		this.host_id = host_id;
			
		this.module_error                = module_error;
		this.messages_evaluator = messages_evaluator;
			
		this.peer = null;
		this.connection = null;
		}
		
	async initialize()
		{
		if (this.peer      ) { this.peer      .destroy(); }
		if (this.connection) { this.connection = null   ; }
		
		this.peer = new window.Peer();
		
		this.peer.on("open", () => 
			{
			this.connection = this.peer.connect(this.host_id);

			this.connection.on("data", (data) => this.messages_evaluator.call(data));
			this.connection.on("error", (error) => this.module_error.append("Connection error: " + error.message));
			});

		this.peer.on("error", (error) => this.module_error.append("Peer error: " + error.message));
		}
		
	send_to_host(packet)
		{
		if (this.connection && this.connection.open) 
			{ 
			this.connection.send(packet); 
			}
		}
	};
