export const cloudExperiments = [
  {
    id: 101, number: 1, title: 'Cloud Account and Billing Configuration', difficulty: 'Beginner',
    objective: 'Create a secure cloud account setup with billing alerts and budgets.',
    aim: 'Plan an account structure that limits accidental spending and unauthorized access.',
    theory: 'Cloud cost control begins with account ownership, regions, billing alerts, budgets, and separate environments. Protecting the root or owner account is essential.',
    procedure: ['Create or use a lab cloud account.', 'Enable multi-factor authentication for the administrator.', 'Configure a monthly budget and alert threshold.', 'Choose a nearby region for a low-latency lab.', 'Document account security and cost controls.'],
    youtubeUrl: 'https://www.youtube.com/results?search_query=cloud+account+billing+budget+tutorial', colabUrl: '',
    code: `# Account setup checklist
account = {
    "administrator_mfa": True,
    "billing_alert": True,
    "monthly_budget": 25,
    "alert_threshold_percent": 80,
    "lab_region": "us-east-1"
}

for setting, value in account.items():
    print(f"{setting}: {value}")

assert account["administrator_mfa"]
assert account["billing_alert"]
print("Account baseline configured")`,
  },
  {
    id: 102, number: 2, title: 'Virtual Machine Deployment', difficulty: 'Beginner',
    objective: 'Deploy a Linux virtual machine and connect it securely.',
    aim: 'Provision and connect to a basic compute instance.',
    theory: 'A virtual machine provides on-demand compute from a provider. A key pair, network rule, public address, operating system image, and instance size form a basic deployment.',
    procedure: ['Choose a Linux image and small instance size.', 'Create or use an SSH key pair.', 'Configure the network security rule for SSH.', 'Launch the virtual machine.', 'Connect through SSH and inspect system resources.'],
    youtubeUrl: 'https://www.youtube.com/results?search_query=create+linux+virtual+machine+cloud+tutorial', colabUrl: '',
    code: `# Use this script on the provisioned Linux VM
import platform
import shutil

print("Cloud VM information")
print("OS:", platform.platform())
print("Python:", platform.python_version())
print("CPU architecture:", platform.machine())
print("Memory bytes:", shutil.disk_usage("/").total)
print("Host:", platform.node())`,
  },
  {
    id: 103, number: 3, title: 'Dockerized Web Application', difficulty: 'Intermediate',
    objective: 'Package and run a web application in a Docker container.',
    aim: 'Create a portable container image and run it locally or in the cloud.',
    theory: 'Containers package application code, dependencies, and runtime settings. Docker uses a Dockerfile to build an image that can run consistently across environments.',
    procedure: ['Create a simple web application.', 'Write a Dockerfile.', 'Build the container image.', 'Run the container and map a host port.', 'Verify the application and container logs.'],
    youtubeUrl: 'https://www.youtube.com/results?search_query=docker+container+web+application+tutorial', colabUrl: '',
    code: `FROM python:3.12-slim
WORKDIR /app
COPY app.py /app/app.py
RUN pip install --no-cache-dir flask
EXPOSE 8080
CMD ["python", "app.py"]

# app.py
from flask import Flask
app = Flask(__name__)

@app.get("/")
def home():
    return {"status": "running", "service": "cloud-demo"}

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080)`,
  },
  {
    id: 104, number: 4, title: 'Virtual Network and Subnet Design', difficulty: 'Intermediate',
    objective: 'Design isolated cloud network segments and routing rules.',
    aim: 'Separate public and private workloads using virtual networks and subnets.',
    theory: 'A virtual network groups cloud resources into private address spaces. Subnets divide workloads, while routing and security rules control communication.',
    procedure: ['Choose a private address range.', 'Divide it into public and private subnets.', 'Assign CIDR ranges and route rules.', 'Place a web tier in the public subnet.', 'Place the database tier in the private subnet.'],
    youtubeUrl: 'https://www.youtube.com/results?search_query=cloud+virtual+network+subnet+tutorial', colabUrl: '',
    code: `import ipaddress

network = ipaddress.ip_network("10.0.0.0/16")
public, private = list(network.subnets(new_prefix=24))[:2]

print("VNet:", network)
print("Public subnet:", public)
print("Private subnet:", private)

for subnet in (public, private):
    print(subnet, "usable hosts:", subnet.num_addresses - 5)`,
  },
  {
    id: 105, number: 5, title: 'Cloud Object Storage Upload', difficulty: 'Beginner',
    objective: 'Create a storage bucket, upload objects, and configure access safely.',
    aim: 'Understand object storage, metadata, lifecycle, and public access controls.',
    theory: 'Object storage holds files as objects in a flat namespace. Buckets use policies and lifecycle rules to control access, retention, and cost.',
    procedure: ['Create a private storage bucket.', 'Upload a small text or image object.', 'Add metadata and verify the object.', 'Generate a temporary signed URL.', 'Configure lifecycle deletion or archival.'],
    youtubeUrl: 'https://www.youtube.com/results?search_query=cloud+object+storage+bucket+tutorial', colabUrl: '',
    code: `# Provider-neutral object storage example
class ObjectStore:
    def __init__(self):
        self.objects = {}

    def upload(self, key, content, metadata=None):
        self.objects[key] = {"content": content, "metadata": metadata or {}}

    def download(self, key):
        return self.objects[key]

store = ObjectStore()
store.upload("notes/cloud.txt", "Digital Library cloud notes", {"class": "lab"})
print(store.download("notes/cloud.txt"))`,
  },
  {
    id: 106, number: 6, title: 'Load Balancer and Health Check', difficulty: 'Intermediate',
    objective: 'Configure traffic distribution and automatic health checks.',
    aim: 'Improve availability by routing requests to healthy service instances.',
    theory: 'A load balancer receives client traffic and distributes it across registered targets. Health checks remove unhealthy targets until they recover.',
    procedure: ['Deploy two small web instances.', 'Configure a health-check endpoint.', 'Create a load balancer.', 'Register both instances.', 'Stop one instance and verify traffic behavior.'],
    youtubeUrl: 'https://www.youtube.com/results?search_query=cloud+load+balancer+health+check+tutorial', colabUrl: '',
    code: `targets = [
    {"name": "web-1", "healthy": True},
    {"name": "web-2", "healthy": True},
]

import random

# One target fails a health check
targets[1]["healthy"] = False
healthy_targets = [target for target in targets if target["healthy"]]
print("Healthy targets:", [target["name"] for target in healthy_targets])
print("Traffic target:", random.choice(healthy_targets)["name"])
print("Failed target removed from load balancer")`,
  },
  {
    id: 107, number: 7, title: 'Identity and Least-Privilege Policy', difficulty: 'Intermediate',
    objective: 'Define cloud roles and enforce least-privilege permissions.',
    aim: 'Create a student role that can read a bucket without administration rights.',
    theory: 'Identity and access management connects authenticated identities to authorized actions. Policies should grant only resources and actions required for the role.',
    procedure: ['Create a test identity and role.', 'Start with no permissions.', 'Add read-only object storage access.', 'Attempt an unauthorized administrative action.', 'Review audit logs and refine the policy.'],
    youtubeUrl: 'https://www.youtube.com/results?search_query=cloud+identity+iam+least+privilege+tutorial', colabUrl: '',
    code: `role = {"read_object": True, "delete_object": False, "create_bucket": False}

def authorize(action):
    return role.get(action, False)

for action in ("read_object", "delete_object", "create_bucket"):
    print(action, "allowed" if authorize(action) else "denied")

assert authorize("read_object")
assert not authorize("delete_object")
print("Least-privilege policy verified")`,
  },
  {
    id: 108, number: 8, title: 'Serverless Function and CI/CD Pipeline', difficulty: 'Advanced',
    objective: 'Deploy a serverless function through an automated pipeline.',
    aim: 'Use source control, a build step, deployment, and monitoring together.',
    theory: 'Serverless functions execute event-driven code without managing servers. CI/CD automates testing and deployment while logs and metrics provide observability.',
    procedure: ['Create a small function returning JSON.', 'Commit the function and workflow configuration.', 'Configure build and test stages.', 'Deploy to a serverless platform.', 'Invoke the function and inspect logs and metrics.'],
    youtubeUrl: 'https://www.youtube.com/results?search_query=serverless+ci+cd+tutorial+github+actions', colabUrl: '',
    code: `def lambda_handler(event, context):
    name = event.get("name", "Student")
    return {
        "statusCode": 200,
        "body": {"message": f"Hello, {name}!", "runtime": "serverless-python"}
    }

print(lambda_handler({"name": "Cloud Learner"}, None))`,
  },
];
