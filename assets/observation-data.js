window.OBSERVATION_POINTS = {
  "publish": {
    "title": "Publish entry",
    "where": "Publisher process",
    "fields": "rcl / rmw publish",
    "captures": "Original publish-entry timestamp and calling process/thread; optional rcl entry adds the API boundary.",
    "cost": "A userspace probe trap at each enabled entry. The optional rcl probe adds another trap per publication; per-point time cost was not measured.",
    "technical": "The rmw publish entry provides a middleware boundary. An optional rcl publish probe marks the ROS client-library boundary before it."
  },
  "identity": {
    "title": "Middleware identity",
    "where": "Publisher process",
    "fields": "Writer and sample",
    "captures": "Writer identity, sequence number or source timestamp, according to the supported middleware path. This ties the publish attempt to transport evidence.",
    "cost": "Library probes and identity matching consume CPU and retained evidence. No payload rewrite; numeric overhead depends on the implementation and workload.",
    "technical": "For DDS, link a writer GUID and sequence number, or a unique source timestamp when supported. Zenoh can use the attachment source time and sequence. A matching take connects the same sample to the subscriber."
  },
  "send": {
    "title": "Socket send",
    "where": "Publisher kernel",
    "fields": "Send boundary",
    "captures": "Socket-send and device-queue observations separate publish work from the sender kernel span when both boundaries are present.",
    "cost": "Kernel observation and event-buffer writes. Missing socket boundaries are merged, not assigned zero cost.",
    "technical": "For an asynchronous send, the send thread’s wake or first run can mark the handoff when observed. A same-thread send proceeds without that handoff."
  },
  "tx": {
    "title": "Device queue",
    "where": "Publisher kernel",
    "fields": "Clock A at egress",
    "captures": "Packet/sample identity and the local device-queue timestamp. This is the sending boundary of an eligible network segment.",
    "cost": "Packet parsing and event emission. This observation does not configure the interface or its queue.",
    "technical": "On the illustrated UDP path, net_dev_queue marks the sender’s device queue and supplies the local endpoint for the network span."
  },
  "network": {
    "title": "Network crossing",
    "where": "Between hosts",
    "fields": "Clock A → clock B",
    "captures": "Matched forward and reverse observations bound the clock offset. Each endpoint keeps its local timestamp; the crossing carries the offset interval.",
    "cost": "Passive matching retains traffic evidence. Explicit live exchange adds datagrams; its rate and retention affect overhead. No host-clock synchronization is configured.",
    "technical": "The illustrated UDP span starts at the sender device queue and ends at receiver ingress. Matched traffic in both directions constrains opposite sides of the clock-offset interval."
  },
  "rx": {
    "title": "NIC / IP receive",
    "where": "Subscriber kernel",
    "fields": "Clock B at ingress",
    "captures": "The first and completing packet observations for a sample, plus identity, when the path provides them.",
    "cost": "Kernel probes and packet-key processing. Reassembly, missing packets or unavailable boundaries can widen or merge the segment.",
    "technical": "On the illustrated UDP path, netif_receive_skb marks kernel ingress. A downstream socket enqueue may provide the next receive boundary."
  },
  "receive": {
    "title": "Socket / middleware read",
    "where": "Subscriber process",
    "fields": "Enqueue and consume",
    "captures": "Socket enqueue, consume or transport-arrival boundaries distinguish receive-kernel work from middleware waiting.",
    "cost": "Receive-path event records and matching. On a shared-memory path, packet/socket boundaries do not apply.",
    "technical": "Socket enqueue and socket consume can separate kernel or socket waiting from the middleware read. Use the transport-arrival boundary where the supported path provides it."
  },
  "executor": {
    "title": "Executor",
    "where": "Subscriber process",
    "fields": "Wake, run or become free",
    "captures": "Wakeup and scheduled-run observations, or the first eligible callback-end / wait boundary when the executor was already running.",
    "cost": "Scheduler events and optional callback/end or executor probes. A no-wake delivery is kept distinct from a woken one; no per-point microsecond overhead was measured.",
    "technical": "The woken path uses wake and scheduled-run observations. The no-wake path can use the first eligible callback-end or wait boundary when the executor was already occupied."
  },
  "take": {
    "title": "Take",
    "where": "Subscriber process",
    "fields": "Original delivery",
    "captures": "Successful take evidence and original sample identity or source timestamp where supported. Endpoint takes also provide receive-side rates.",
    "cost": "Userspace probes and matching at existing calls. No extra ROS subscriber is required for endpoint counting.",
    "technical": "A successful rcl_take marks delivery on paths with that boundary. Original sample identity or source time helps tie the take to its publisher."
  },
  "callback": {
    "title": "Callback entry / end",
    "where": "Subscriber process",
    "fields": "Application boundary",
    "captures": "The callback entry belonging to the original take; optional callback end provides execution duration. Unavailable relationships remain explicit.",
    "cost": "Existing callback hooks are observed where supported. Optional events add collection work; this is not a zero-overhead claim.",
    "technical": "Callback entry marks when the application begins handling the sample. An optional callback-end observation provides the callback execution span."
  }
};
