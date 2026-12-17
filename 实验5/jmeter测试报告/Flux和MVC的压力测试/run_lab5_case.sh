#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 4 ]]; then
  echo "Usage: $0 <implementation> <threads> <ramp-up-seconds> <finite-loops>" >&2
  exit 2
fi

impl="$1"
threads="$2"
rampup="$3"
loops="$4"

if [[ ! "$impl" =~ ^[A-Za-z0-9_-]+$ ]] ||
   [[ ! "$threads" =~ ^[1-9][0-9]*$ ]] ||
   [[ ! "$rampup" =~ ^[1-9][0-9]*$ ]] ||
   [[ ! "$loops" =~ ^[1-9][0-9]*$ ]]; then
  echo "Invalid arguments; loops must be a finite positive integer." >&2
  exit 2
fi

jmeter_home="${JMETER_HOME:-/root/apache-jmeter-5.6.3}"
work_dir="${LAB5_WORK_DIR:-$PWD}"
run_name="Lab5Multi-${impl}-${threads}-${rampup}-${loops}"
run_dir="$work_dir/$run_name"

mkdir -p "$run_dir"
"$jmeter_home/bin/jmeter" \
  -n \
  -t "$work_dir/ReadProductPool100.jmx" \
  -Jthread.num="$threads" \
  -Jrampup.period="$rampup" \
  -Jloop.count="$loops" \
  -l "$run_dir/result.jtl" \
  -e \
  -o "$run_dir/report"

echo "$run_dir"
