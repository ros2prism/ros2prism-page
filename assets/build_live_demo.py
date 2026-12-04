"""Build the page's C++ example with the ROS environment already installed."""
from pathlib import Path
import os,subprocess
prefix=Path('/opt/ros')/os.environ.get('ROS_DISTRO','humble')
source=Path(__file__).with_name('live_demo.cpp')
args=['g++','-std=c++17','-O1','-pthread',str(source),'-o','live_demo','-I'+str(prefix/'include')]
args += ['-I'+str(p) for p in (prefix/'include').iterdir() if p.is_dir() and (p/p.name).is_dir()]
args += ['-L'+str(prefix/'lib'),'-Wl,-rpath,'+str(prefix/'lib')]
args += ['-l'+lib for lib in ['rclcpp','rcl','rcutils','rmw','rosidl_typesupport_cpp','std_msgs__rosidl_typesupport_cpp','libstatistics_collector','tracetools','statistics_msgs__rosidl_typesupport_cpp','rcl_interfaces__rosidl_typesupport_cpp']]
raise SystemExit(subprocess.run(args).returncode)
