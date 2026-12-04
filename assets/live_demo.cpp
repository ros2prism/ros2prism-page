#include <rclcpp/rclcpp.hpp>
#include <std_msgs/msg/string.hpp>
#include <chrono>
#include <thread>
#include <iostream>
#include <string>
using namespace std::chrono_literals;
class Demo : public rclcpp::Node {
  rclcpp::Publisher<std_msgs::msg::String>::SharedPtr pub_;
  rclcpp::Subscription<std_msgs::msg::String>::SharedPtr sub_;
  rclcpp::TimerBase::SharedPtr timer_, blocker_;
  uint64_t seq_=0;
public:
  Demo(bool sender, int busy) : Node(sender ? "scan_source" : "scan_processor") {
    auto qos=rclcpp::QoS(rclcpp::KeepLast(50)).reliable();
    qos.deadline(rclcpp::Duration::from_seconds(.1));
    if(sender) {
      pub_=create_publisher<std_msgs::msg::String>("/control",qos);
      timer_=create_wall_timer(50ms,[this]{std_msgs::msg::String m;m.data=std::to_string(++seq_)+std::string(230,'x');pub_->publish(m);if(seq_%20==0)std::cout<<"published="<<seq_<<std::endl;});
    } else {
      sub_=create_subscription<std_msgs::msg::String>("/control",qos,[this](std_msgs::msg::String::ConstSharedPtr m){++seq_;if(seq_%20==0)std::cout<<"received="<<seq_<<" sample="<<m->data.substr(0,m->data.find('x'))<<std::endl;});
      if(busy>0) blocker_=create_wall_timer(250ms,[busy]{std::this_thread::sleep_for(std::chrono::milliseconds(busy));});
    }
  }
};
int main(int argc,char**argv){bool sender=argc>1&&std::string(argv[1])=="publisher";int busy=argc>2?std::stoi(argv[2]):0;rclcpp::init(argc,argv);rclcpp::spin(std::make_shared<Demo>(sender,busy));rclcpp::shutdown();}
