## Description

> - A technical presentation about OS fundamentals in server world with demo.
> - I presented this infront of engineering team during our [Aphex](https://www.aphex.co/) workshop last December 04.
> - This focuses only on Process, Threads, and Scheduler.
> - The demo is Node runtime environment focus only.
> - But the OS concepts should apply in Go, Python, C/C++, Rust, etc.

<br />
<br />
<br />



## Local Development

> - Sadly, I coded this Debian Linux, so not sure if this will work in MacOS/Windows.
> - Take note, the number of threads might vary depending on the operating systems.
> - Install [btop](https://github.com/aristocratos/btop) to investigate the process and threads.
> - Run the following program, choose only one that you want to observed and investigate.

```sh
# Run the demo process program.
make demo-process
curl localhost:3000

# Run the demo threads program.
make demo-threads
curl localhost:3000/info
curl localhost:3000/async

# Run the demo worker threads.
# If you run first /info it will show 9 threads.
# If you run next the /worker it will show 11 threads.
make demo-worker-threads
curl localhost:3000/info
curl localhost:3000/worker

# Run the demo cluster.
# Check the btop and you will see multiple instances of your node based on the number of CPU core you have.
make demo-cluster
```
