/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 3.0, "minX": 0.0, "maxY": 297.0, "series": [{"data": [[0.0, 3.0], [0.1, 7.0], [0.2, 9.0], [0.3, 12.0], [0.4, 13.0], [0.5, 16.0], [0.6, 16.0], [0.7, 17.0], [0.8, 19.0], [0.9, 20.0], [1.0, 21.0], [1.1, 21.0], [1.2, 22.0], [1.3, 23.0], [1.4, 25.0], [1.5, 26.0], [1.6, 27.0], [1.7, 28.0], [1.8, 29.0], [1.9, 30.0], [2.0, 30.0], [2.1, 31.0], [2.2, 32.0], [2.3, 32.0], [2.4, 32.0], [2.5, 33.0], [2.6, 33.0], [2.7, 34.0], [2.8, 34.0], [2.9, 34.0], [3.0, 34.0], [3.1, 35.0], [3.2, 35.0], [3.3, 35.0], [3.4, 36.0], [3.5, 36.0], [3.6, 36.0], [3.7, 37.0], [3.8, 37.0], [3.9, 37.0], [4.0, 37.0], [4.1, 37.0], [4.2, 38.0], [4.3, 38.0], [4.4, 38.0], [4.5, 38.0], [4.6, 38.0], [4.7, 38.0], [4.8, 39.0], [4.9, 39.0], [5.0, 39.0], [5.1, 39.0], [5.2, 39.0], [5.3, 40.0], [5.4, 40.0], [5.5, 40.0], [5.6, 40.0], [5.7, 40.0], [5.8, 41.0], [5.9, 41.0], [6.0, 41.0], [6.1, 41.0], [6.2, 41.0], [6.3, 41.0], [6.4, 42.0], [6.5, 42.0], [6.6, 42.0], [6.7, 42.0], [6.8, 42.0], [6.9, 43.0], [7.0, 43.0], [7.1, 43.0], [7.2, 43.0], [7.3, 43.0], [7.4, 44.0], [7.5, 44.0], [7.6, 44.0], [7.7, 44.0], [7.8, 44.0], [7.9, 44.0], [8.0, 44.0], [8.1, 45.0], [8.2, 45.0], [8.3, 45.0], [8.4, 45.0], [8.5, 45.0], [8.6, 45.0], [8.7, 45.0], [8.8, 46.0], [8.9, 46.0], [9.0, 46.0], [9.1, 46.0], [9.2, 46.0], [9.3, 46.0], [9.4, 46.0], [9.5, 47.0], [9.6, 47.0], [9.7, 47.0], [9.8, 47.0], [9.9, 47.0], [10.0, 47.0], [10.1, 47.0], [10.2, 48.0], [10.3, 48.0], [10.4, 48.0], [10.5, 48.0], [10.6, 48.0], [10.7, 48.0], [10.8, 49.0], [10.9, 49.0], [11.0, 49.0], [11.1, 49.0], [11.2, 49.0], [11.3, 49.0], [11.4, 49.0], [11.5, 49.0], [11.6, 50.0], [11.7, 50.0], [11.8, 50.0], [11.9, 50.0], [12.0, 50.0], [12.1, 50.0], [12.2, 50.0], [12.3, 50.0], [12.4, 50.0], [12.5, 51.0], [12.6, 51.0], [12.7, 51.0], [12.8, 51.0], [12.9, 51.0], [13.0, 51.0], [13.1, 51.0], [13.2, 51.0], [13.3, 52.0], [13.4, 52.0], [13.5, 52.0], [13.6, 52.0], [13.7, 52.0], [13.8, 52.0], [13.9, 52.0], [14.0, 52.0], [14.1, 52.0], [14.2, 53.0], [14.3, 53.0], [14.4, 53.0], [14.5, 53.0], [14.6, 53.0], [14.7, 53.0], [14.8, 53.0], [14.9, 53.0], [15.0, 53.0], [15.1, 53.0], [15.2, 54.0], [15.3, 54.0], [15.4, 54.0], [15.5, 54.0], [15.6, 54.0], [15.7, 54.0], [15.8, 54.0], [15.9, 55.0], [16.0, 55.0], [16.1, 55.0], [16.2, 55.0], [16.3, 55.0], [16.4, 55.0], [16.5, 55.0], [16.6, 55.0], [16.7, 56.0], [16.8, 56.0], [16.9, 56.0], [17.0, 56.0], [17.1, 56.0], [17.2, 56.0], [17.3, 56.0], [17.4, 56.0], [17.5, 56.0], [17.6, 57.0], [17.7, 57.0], [17.8, 57.0], [17.9, 57.0], [18.0, 57.0], [18.1, 57.0], [18.2, 57.0], [18.3, 57.0], [18.4, 57.0], [18.5, 58.0], [18.6, 58.0], [18.7, 58.0], [18.8, 58.0], [18.9, 58.0], [19.0, 58.0], [19.1, 58.0], [19.2, 59.0], [19.3, 59.0], [19.4, 59.0], [19.5, 59.0], [19.6, 59.0], [19.7, 59.0], [19.8, 60.0], [19.9, 60.0], [20.0, 60.0], [20.1, 60.0], [20.2, 60.0], [20.3, 60.0], [20.4, 60.0], [20.5, 60.0], [20.6, 60.0], [20.7, 61.0], [20.8, 61.0], [20.9, 61.0], [21.0, 61.0], [21.1, 61.0], [21.2, 61.0], [21.3, 62.0], [21.4, 62.0], [21.5, 62.0], [21.6, 62.0], [21.7, 62.0], [21.8, 62.0], [21.9, 62.0], [22.0, 63.0], [22.1, 63.0], [22.2, 63.0], [22.3, 63.0], [22.4, 63.0], [22.5, 63.0], [22.6, 64.0], [22.7, 64.0], [22.8, 64.0], [22.9, 64.0], [23.0, 64.0], [23.1, 64.0], [23.2, 65.0], [23.3, 65.0], [23.4, 65.0], [23.5, 65.0], [23.6, 65.0], [23.7, 65.0], [23.8, 65.0], [23.9, 65.0], [24.0, 66.0], [24.1, 66.0], [24.2, 66.0], [24.3, 66.0], [24.4, 66.0], [24.5, 66.0], [24.6, 66.0], [24.7, 66.0], [24.8, 67.0], [24.9, 67.0], [25.0, 67.0], [25.1, 67.0], [25.2, 67.0], [25.3, 67.0], [25.4, 67.0], [25.5, 67.0], [25.6, 68.0], [25.7, 68.0], [25.8, 68.0], [25.9, 68.0], [26.0, 68.0], [26.1, 68.0], [26.2, 68.0], [26.3, 69.0], [26.4, 69.0], [26.5, 69.0], [26.6, 69.0], [26.7, 69.0], [26.8, 69.0], [26.9, 69.0], [27.0, 70.0], [27.1, 70.0], [27.2, 70.0], [27.3, 70.0], [27.4, 70.0], [27.5, 70.0], [27.6, 70.0], [27.7, 70.0], [27.8, 70.0], [27.9, 71.0], [28.0, 71.0], [28.1, 71.0], [28.2, 71.0], [28.3, 71.0], [28.4, 71.0], [28.5, 72.0], [28.6, 72.0], [28.7, 72.0], [28.8, 72.0], [28.9, 72.0], [29.0, 72.0], [29.1, 73.0], [29.2, 73.0], [29.3, 73.0], [29.4, 73.0], [29.5, 73.0], [29.6, 74.0], [29.7, 74.0], [29.8, 74.0], [29.9, 74.0], [30.0, 74.0], [30.1, 74.0], [30.2, 75.0], [30.3, 75.0], [30.4, 75.0], [30.5, 75.0], [30.6, 75.0], [30.7, 75.0], [30.8, 76.0], [30.9, 76.0], [31.0, 76.0], [31.1, 76.0], [31.2, 76.0], [31.3, 76.0], [31.4, 76.0], [31.5, 77.0], [31.6, 77.0], [31.7, 77.0], [31.8, 77.0], [31.9, 77.0], [32.0, 77.0], [32.1, 78.0], [32.2, 78.0], [32.3, 78.0], [32.4, 78.0], [32.5, 78.0], [32.6, 78.0], [32.7, 78.0], [32.8, 78.0], [32.9, 79.0], [33.0, 79.0], [33.1, 79.0], [33.2, 79.0], [33.3, 79.0], [33.4, 79.0], [33.5, 79.0], [33.6, 79.0], [33.7, 80.0], [33.8, 80.0], [33.9, 80.0], [34.0, 80.0], [34.1, 80.0], [34.2, 80.0], [34.3, 80.0], [34.4, 80.0], [34.5, 80.0], [34.6, 80.0], [34.7, 80.0], [34.8, 81.0], [34.9, 81.0], [35.0, 81.0], [35.1, 81.0], [35.2, 81.0], [35.3, 81.0], [35.4, 81.0], [35.5, 82.0], [35.6, 82.0], [35.7, 82.0], [35.8, 82.0], [35.9, 82.0], [36.0, 82.0], [36.1, 82.0], [36.2, 83.0], [36.3, 83.0], [36.4, 83.0], [36.5, 83.0], [36.6, 83.0], [36.7, 83.0], [36.8, 83.0], [36.9, 83.0], [37.0, 83.0], [37.1, 84.0], [37.2, 84.0], [37.3, 84.0], [37.4, 84.0], [37.5, 84.0], [37.6, 84.0], [37.7, 84.0], [37.8, 84.0], [37.9, 84.0], [38.0, 85.0], [38.1, 85.0], [38.2, 85.0], [38.3, 85.0], [38.4, 85.0], [38.5, 85.0], [38.6, 85.0], [38.7, 85.0], [38.8, 85.0], [38.9, 86.0], [39.0, 86.0], [39.1, 86.0], [39.2, 86.0], [39.3, 86.0], [39.4, 86.0], [39.5, 86.0], [39.6, 87.0], [39.7, 87.0], [39.8, 87.0], [39.9, 87.0], [40.0, 87.0], [40.1, 87.0], [40.2, 87.0], [40.3, 87.0], [40.4, 88.0], [40.5, 88.0], [40.6, 88.0], [40.7, 88.0], [40.8, 88.0], [40.9, 88.0], [41.0, 88.0], [41.1, 89.0], [41.2, 89.0], [41.3, 89.0], [41.4, 89.0], [41.5, 89.0], [41.6, 89.0], [41.7, 90.0], [41.8, 90.0], [41.9, 90.0], [42.0, 90.0], [42.1, 90.0], [42.2, 90.0], [42.3, 90.0], [42.4, 90.0], [42.5, 91.0], [42.6, 91.0], [42.7, 91.0], [42.8, 91.0], [42.9, 91.0], [43.0, 91.0], [43.1, 92.0], [43.2, 92.0], [43.3, 92.0], [43.4, 92.0], [43.5, 92.0], [43.6, 92.0], [43.7, 92.0], [43.8, 93.0], [43.9, 93.0], [44.0, 93.0], [44.1, 93.0], [44.2, 93.0], [44.3, 93.0], [44.4, 93.0], [44.5, 93.0], [44.6, 94.0], [44.7, 94.0], [44.8, 94.0], [44.9, 94.0], [45.0, 94.0], [45.1, 94.0], [45.2, 94.0], [45.3, 95.0], [45.4, 95.0], [45.5, 95.0], [45.6, 95.0], [45.7, 96.0], [45.8, 96.0], [45.9, 96.0], [46.0, 96.0], [46.1, 96.0], [46.2, 96.0], [46.3, 97.0], [46.4, 97.0], [46.5, 97.0], [46.6, 97.0], [46.7, 97.0], [46.8, 97.0], [46.9, 97.0], [47.0, 98.0], [47.1, 98.0], [47.2, 98.0], [47.3, 98.0], [47.4, 98.0], [47.5, 98.0], [47.6, 99.0], [47.7, 99.0], [47.8, 99.0], [47.9, 99.0], [48.0, 99.0], [48.1, 99.0], [48.2, 99.0], [48.3, 100.0], [48.4, 100.0], [48.5, 100.0], [48.6, 100.0], [48.7, 100.0], [48.8, 100.0], [48.9, 101.0], [49.0, 101.0], [49.1, 101.0], [49.2, 101.0], [49.3, 101.0], [49.4, 101.0], [49.5, 101.0], [49.6, 102.0], [49.7, 102.0], [49.8, 102.0], [49.9, 102.0], [50.0, 102.0], [50.1, 102.0], [50.2, 103.0], [50.3, 103.0], [50.4, 103.0], [50.5, 103.0], [50.6, 103.0], [50.7, 103.0], [50.8, 103.0], [50.9, 104.0], [51.0, 104.0], [51.1, 104.0], [51.2, 104.0], [51.3, 104.0], [51.4, 104.0], [51.5, 104.0], [51.6, 104.0], [51.7, 105.0], [51.8, 105.0], [51.9, 105.0], [52.0, 105.0], [52.1, 105.0], [52.2, 105.0], [52.3, 106.0], [52.4, 106.0], [52.5, 106.0], [52.6, 106.0], [52.7, 106.0], [52.8, 106.0], [52.9, 106.0], [53.0, 106.0], [53.1, 107.0], [53.2, 107.0], [53.3, 107.0], [53.4, 107.0], [53.5, 107.0], [53.6, 107.0], [53.7, 107.0], [53.8, 107.0], [53.9, 108.0], [54.0, 108.0], [54.1, 108.0], [54.2, 108.0], [54.3, 108.0], [54.4, 109.0], [54.5, 109.0], [54.6, 109.0], [54.7, 109.0], [54.8, 109.0], [54.9, 109.0], [55.0, 109.0], [55.1, 110.0], [55.2, 110.0], [55.3, 110.0], [55.4, 110.0], [55.5, 110.0], [55.6, 110.0], [55.7, 110.0], [55.8, 110.0], [55.9, 111.0], [56.0, 111.0], [56.1, 111.0], [56.2, 111.0], [56.3, 111.0], [56.4, 111.0], [56.5, 112.0], [56.6, 112.0], [56.7, 112.0], [56.8, 112.0], [56.9, 112.0], [57.0, 112.0], [57.1, 113.0], [57.2, 113.0], [57.3, 113.0], [57.4, 113.0], [57.5, 113.0], [57.6, 113.0], [57.7, 114.0], [57.8, 114.0], [57.9, 114.0], [58.0, 114.0], [58.1, 114.0], [58.2, 115.0], [58.3, 115.0], [58.4, 115.0], [58.5, 115.0], [58.6, 115.0], [58.7, 115.0], [58.8, 116.0], [58.9, 116.0], [59.0, 116.0], [59.1, 116.0], [59.2, 116.0], [59.3, 116.0], [59.4, 116.0], [59.5, 117.0], [59.6, 117.0], [59.7, 117.0], [59.8, 117.0], [59.9, 117.0], [60.0, 117.0], [60.1, 117.0], [60.2, 118.0], [60.3, 118.0], [60.4, 118.0], [60.5, 118.0], [60.6, 118.0], [60.7, 118.0], [60.8, 119.0], [60.9, 119.0], [61.0, 119.0], [61.1, 119.0], [61.2, 119.0], [61.3, 119.0], [61.4, 120.0], [61.5, 120.0], [61.6, 120.0], [61.7, 120.0], [61.8, 120.0], [61.9, 120.0], [62.0, 121.0], [62.1, 121.0], [62.2, 121.0], [62.3, 121.0], [62.4, 121.0], [62.5, 121.0], [62.6, 121.0], [62.7, 121.0], [62.8, 122.0], [62.9, 122.0], [63.0, 122.0], [63.1, 122.0], [63.2, 122.0], [63.3, 122.0], [63.4, 122.0], [63.5, 123.0], [63.6, 123.0], [63.7, 123.0], [63.8, 123.0], [63.9, 123.0], [64.0, 123.0], [64.1, 123.0], [64.2, 124.0], [64.3, 124.0], [64.4, 124.0], [64.5, 124.0], [64.6, 124.0], [64.7, 124.0], [64.8, 124.0], [64.9, 125.0], [65.0, 125.0], [65.1, 125.0], [65.2, 125.0], [65.3, 125.0], [65.4, 125.0], [65.5, 125.0], [65.6, 126.0], [65.7, 126.0], [65.8, 126.0], [65.9, 126.0], [66.0, 126.0], [66.1, 126.0], [66.2, 127.0], [66.3, 127.0], [66.4, 127.0], [66.5, 127.0], [66.6, 127.0], [66.7, 127.0], [66.8, 127.0], [66.9, 127.0], [67.0, 128.0], [67.1, 128.0], [67.2, 128.0], [67.3, 128.0], [67.4, 128.0], [67.5, 128.0], [67.6, 128.0], [67.7, 128.0], [67.8, 128.0], [67.9, 129.0], [68.0, 129.0], [68.1, 129.0], [68.2, 129.0], [68.3, 129.0], [68.4, 129.0], [68.5, 130.0], [68.6, 130.0], [68.7, 130.0], [68.8, 130.0], [68.9, 130.0], [69.0, 130.0], [69.1, 130.0], [69.2, 130.0], [69.3, 131.0], [69.4, 131.0], [69.5, 131.0], [69.6, 131.0], [69.7, 131.0], [69.8, 131.0], [69.9, 131.0], [70.0, 132.0], [70.1, 132.0], [70.2, 132.0], [70.3, 132.0], [70.4, 132.0], [70.5, 132.0], [70.6, 132.0], [70.7, 133.0], [70.8, 133.0], [70.9, 133.0], [71.0, 133.0], [71.1, 133.0], [71.2, 134.0], [71.3, 134.0], [71.4, 134.0], [71.5, 134.0], [71.6, 134.0], [71.7, 134.0], [71.8, 134.0], [71.9, 135.0], [72.0, 135.0], [72.1, 135.0], [72.2, 135.0], [72.3, 135.0], [72.4, 135.0], [72.5, 135.0], [72.6, 136.0], [72.7, 136.0], [72.8, 136.0], [72.9, 136.0], [73.0, 136.0], [73.1, 136.0], [73.2, 137.0], [73.3, 137.0], [73.4, 137.0], [73.5, 137.0], [73.6, 137.0], [73.7, 137.0], [73.8, 138.0], [73.9, 138.0], [74.0, 138.0], [74.1, 138.0], [74.2, 138.0], [74.3, 138.0], [74.4, 138.0], [74.5, 139.0], [74.6, 139.0], [74.7, 139.0], [74.8, 139.0], [74.9, 139.0], [75.0, 140.0], [75.1, 140.0], [75.2, 140.0], [75.3, 140.0], [75.4, 140.0], [75.5, 140.0], [75.6, 141.0], [75.7, 141.0], [75.8, 141.0], [75.9, 141.0], [76.0, 142.0], [76.1, 142.0], [76.2, 142.0], [76.3, 142.0], [76.4, 143.0], [76.5, 143.0], [76.6, 143.0], [76.7, 143.0], [76.8, 143.0], [76.9, 144.0], [77.0, 144.0], [77.1, 144.0], [77.2, 144.0], [77.3, 144.0], [77.4, 144.0], [77.5, 145.0], [77.6, 145.0], [77.7, 145.0], [77.8, 145.0], [77.9, 145.0], [78.0, 145.0], [78.1, 146.0], [78.2, 146.0], [78.3, 146.0], [78.4, 146.0], [78.5, 146.0], [78.6, 147.0], [78.7, 147.0], [78.8, 147.0], [78.9, 147.0], [79.0, 147.0], [79.1, 148.0], [79.2, 148.0], [79.3, 148.0], [79.4, 148.0], [79.5, 149.0], [79.6, 149.0], [79.7, 149.0], [79.8, 149.0], [79.9, 149.0], [80.0, 150.0], [80.1, 150.0], [80.2, 150.0], [80.3, 150.0], [80.4, 150.0], [80.5, 150.0], [80.6, 151.0], [80.7, 151.0], [80.8, 151.0], [80.9, 151.0], [81.0, 151.0], [81.1, 151.0], [81.2, 151.0], [81.3, 152.0], [81.4, 152.0], [81.5, 152.0], [81.6, 152.0], [81.7, 152.0], [81.8, 152.0], [81.9, 153.0], [82.0, 153.0], [82.1, 153.0], [82.2, 153.0], [82.3, 153.0], [82.4, 153.0], [82.5, 154.0], [82.6, 154.0], [82.7, 154.0], [82.8, 154.0], [82.9, 154.0], [83.0, 154.0], [83.1, 154.0], [83.2, 155.0], [83.3, 155.0], [83.4, 155.0], [83.5, 155.0], [83.6, 155.0], [83.7, 156.0], [83.8, 156.0], [83.9, 156.0], [84.0, 156.0], [84.1, 156.0], [84.2, 156.0], [84.3, 156.0], [84.4, 157.0], [84.5, 157.0], [84.6, 157.0], [84.7, 157.0], [84.8, 157.0], [84.9, 157.0], [85.0, 158.0], [85.1, 158.0], [85.2, 158.0], [85.3, 158.0], [85.4, 158.0], [85.5, 158.0], [85.6, 158.0], [85.7, 159.0], [85.8, 159.0], [85.9, 159.0], [86.0, 159.0], [86.1, 159.0], [86.2, 159.0], [86.3, 160.0], [86.4, 160.0], [86.5, 160.0], [86.6, 160.0], [86.7, 160.0], [86.8, 161.0], [86.9, 161.0], [87.0, 161.0], [87.1, 161.0], [87.2, 161.0], [87.3, 162.0], [87.4, 162.0], [87.5, 162.0], [87.6, 162.0], [87.7, 162.0], [87.8, 162.0], [87.9, 162.0], [88.0, 163.0], [88.1, 163.0], [88.2, 163.0], [88.3, 163.0], [88.4, 164.0], [88.5, 164.0], [88.6, 164.0], [88.7, 164.0], [88.8, 164.0], [88.9, 164.0], [89.0, 165.0], [89.1, 165.0], [89.2, 165.0], [89.3, 165.0], [89.4, 166.0], [89.5, 166.0], [89.6, 166.0], [89.7, 166.0], [89.8, 167.0], [89.9, 167.0], [90.0, 167.0], [90.1, 167.0], [90.2, 167.0], [90.3, 168.0], [90.4, 168.0], [90.5, 168.0], [90.6, 168.0], [90.7, 169.0], [90.8, 169.0], [90.9, 169.0], [91.0, 169.0], [91.1, 170.0], [91.2, 170.0], [91.3, 170.0], [91.4, 170.0], [91.5, 171.0], [91.6, 171.0], [91.7, 171.0], [91.8, 171.0], [91.9, 172.0], [92.0, 172.0], [92.1, 172.0], [92.2, 173.0], [92.3, 173.0], [92.4, 173.0], [92.5, 174.0], [92.6, 174.0], [92.7, 174.0], [92.8, 174.0], [92.9, 175.0], [93.0, 175.0], [93.1, 175.0], [93.2, 176.0], [93.3, 176.0], [93.4, 176.0], [93.5, 177.0], [93.6, 177.0], [93.7, 178.0], [93.8, 178.0], [93.9, 178.0], [94.0, 178.0], [94.1, 179.0], [94.2, 179.0], [94.3, 180.0], [94.4, 180.0], [94.5, 180.0], [94.6, 181.0], [94.7, 181.0], [94.8, 182.0], [94.9, 182.0], [95.0, 183.0], [95.1, 183.0], [95.2, 184.0], [95.3, 185.0], [95.4, 185.0], [95.5, 185.0], [95.6, 185.0], [95.7, 186.0], [95.8, 186.0], [95.9, 187.0], [96.0, 187.0], [96.1, 188.0], [96.2, 189.0], [96.3, 189.0], [96.4, 190.0], [96.5, 190.0], [96.6, 191.0], [96.7, 192.0], [96.8, 193.0], [96.9, 193.0], [97.0, 194.0], [97.1, 195.0], [97.2, 196.0], [97.3, 197.0], [97.4, 198.0], [97.5, 199.0], [97.6, 200.0], [97.7, 201.0], [97.8, 201.0], [97.9, 202.0], [98.0, 203.0], [98.1, 204.0], [98.2, 205.0], [98.3, 207.0], [98.4, 209.0], [98.5, 210.0], [98.6, 212.0], [98.7, 214.0], [98.8, 216.0], [98.9, 218.0], [99.0, 220.0], [99.1, 223.0], [99.2, 225.0], [99.3, 228.0], [99.4, 232.0], [99.5, 236.0], [99.6, 242.0], [99.7, 248.0], [99.8, 257.0], [99.9, 264.0], [100.0, 297.0]], "isOverall": false, "label": "Products", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 293.0, "minX": 0.0, "maxY": 5918.0, "series": [{"data": [[0.0, 5789.0], [100.0, 5918.0], [200.0, 293.0]], "isOverall": false, "label": "Products", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 200.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 12000.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 12000.0, "series": [{"data": [[0.0, 12000.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 4.9E-324, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 59.88537906137183, "minX": 1.797303699E12, "maxY": 184.51769911504437, "series": [{"data": [[1.797303701E12, 84.08462164361266], [1.7973037E12, 67.89634146341463], [1.797303699E12, 59.88537906137183], [1.797303709E12, 86.64681724845993], [1.797303708E12, 182.20572916666674], [1.797303707E12, 184.51769911504437], [1.797303706E12, 169.10165073848827], [1.797303705E12, 150.48490077653148], [1.797303704E12, 132.90876565295184], [1.797303703E12, 115.22993311036787], [1.797303702E12, 94.97593582887691]], "isOverall": false, "label": "线程组", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 1.797303709E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 3.0, "minX": 1.0, "maxY": 200.13114754098362, "series": [{"data": [[2.0, 7.0], [3.0, 5.0], [4.0, 11.0], [5.0, 10.5], [6.0, 8.0], [7.0, 23.666666666666668], [8.0, 49.0], [9.0, 40.0], [11.0, 47.333333333333336], [12.0, 49.0], [13.0, 3.0], [14.0, 26.0], [15.0, 3.0], [16.0, 16.0], [17.0, 12.0], [18.0, 33.0], [19.0, 20.5], [20.0, 36.0], [21.0, 34.0], [22.0, 67.5], [23.0, 16.0], [24.0, 31.0], [25.0, 82.0], [26.0, 28.0], [27.0, 29.333333333333332], [28.0, 67.0], [29.0, 42.888888888888886], [30.0, 43.958333333333336], [31.0, 16.0], [33.0, 12.5], [32.0, 26.0], [34.0, 6.5], [35.0, 25.0], [36.0, 20.5], [37.0, 11.2], [38.0, 16.0], [39.0, 28.77777777777778], [40.0, 28.4], [41.0, 51.5], [42.0, 49.133333333333326], [43.0, 43.699999999999996], [44.0, 31.0], [45.0, 25.818181818181817], [46.0, 19.333333333333336], [47.0, 34.53333333333333], [48.0, 35.416666666666664], [49.0, 37.07142857142857], [50.0, 37.42857142857142], [51.0, 49.6], [52.0, 54.75], [53.0, 39.49999999999999], [54.0, 39.333333333333336], [55.0, 32.53333333333333], [56.0, 54.11764705882352], [57.0, 55.0625], [58.0, 49.99999999999999], [59.0, 47.1159420289855], [60.0, 48.15306122448981], [61.0, 47.58333333333333], [62.0, 50.92660550458716], [63.0, 50.32735426008968], [64.0, 49.032258064516114], [65.0, 49.51648351648355], [66.0, 54.56310679611649], [67.0, 59.256000000000014], [68.0, 66.27941176470587], [69.0, 75.11764705882352], [70.0, 54.24193548387096], [71.0, 62.57575757575758], [72.0, 63.52173913043478], [73.0, 81.4], [75.0, 92.5], [74.0, 83.10000000000001], [76.0, 74.41176470588236], [77.0, 60.4102564102564], [78.0, 68.40625], [79.0, 65.29268292682929], [80.0, 63.66153846153848], [81.0, 67.29655172413791], [82.0, 67.15], [83.0, 70.66375545851527], [84.0, 67.93373493975903], [85.0, 68.32087227414326], [86.0, 69.09047619047611], [87.0, 69.53051643192488], [88.0, 68.11711711711713], [89.0, 76.55882352941178], [90.0, 95.84615384615384], [91.0, 98.92857142857143], [92.0, 96.55000000000001], [93.0, 92.94117647058823], [94.0, 117.22222222222223], [95.0, 116.23529411764704], [96.0, 117.33333333333336], [97.0, 118.625], [98.0, 107.46153846153847], [99.0, 91.89795918367346], [100.0, 89.67307692307695], [101.0, 84.88888888888889], [102.0, 83.87179487179489], [103.0, 84.15384615384619], [104.0, 84.88990825688067], [105.0, 86.54666666666667], [106.0, 87.73529411764704], [107.0, 84.6], [108.0, 84.29166666666666], [109.0, 87.63333333333333], [110.0, 87.2549019607843], [111.0, 91.5846153846154], [112.0, 91.93617021276597], [113.0, 95.71100917431197], [114.0, 90.66666666666666], [115.0, 99.70093457943926], [116.0, 99.2125984251968], [117.0, 98.46666666666668], [118.0, 99.61979166666669], [119.0, 95.44247787610622], [120.0, 101.19277108433738], [121.0, 97.12765957446805], [122.0, 103.05405405405405], [123.0, 99.02222222222223], [124.0, 96.59090909090908], [125.0, 124.26881720430106], [126.0, 119.72093023255815], [127.0, 141.45000000000005], [128.0, 134.19999999999996], [129.0, 142.49999999999997], [130.0, 121.63888888888891], [131.0, 140.11428571428573], [132.0, 128.46153846153845], [133.0, 119.8], [134.0, 116.63636363636365], [135.0, 118.08510638297874], [136.0, 107.76190476190476], [137.0, 111.46031746031746], [138.0, 122.20779220779225], [139.0, 115.23076923076923], [140.0, 117.48031496062995], [141.0, 114.98395721925132], [142.0, 118.02127659574468], [143.0, 121.74390243902442], [144.0, 118.21052631578945], [145.0, 126.18181818181819], [146.0, 135.99999999999997], [147.0, 137.6923076923077], [148.0, 129.0307692307692], [149.0, 124.70192307692305], [150.0, 125.54545454545453], [151.0, 130.8191489361702], [152.0, 133.4166666666666], [153.0, 132.67441860465115], [154.0, 129.0631578947368], [155.0, 129.29347826086956], [156.0, 137.33742331288346], [157.0, 134.62576687116567], [158.0, 137.47619047619042], [159.0, 157.64864864864862], [160.0, 153.76315789473685], [161.0, 160.75], [162.0, 169.2777777777778], [163.0, 186.22222222222223], [164.0, 161.13793103448282], [165.0, 163.69444444444443], [166.0, 174.61538461538464], [167.0, 166.15384615384613], [168.0, 146.19148936170214], [169.0, 145.8163265306123], [170.0, 147.31944444444443], [171.0, 145.27586206896552], [172.0, 141.20000000000002], [173.0, 141.52884615384613], [174.0, 144.83870967741933], [175.0, 142.5263157894737], [176.0, 140.26415094339617], [177.0, 152.03999999999996], [178.0, 146.3538461538461], [179.0, 148.29921259842516], [180.0, 149.8529411764706], [181.0, 156.55555555555554], [182.0, 153.03333333333336], [183.0, 158.07999999999998], [184.0, 157.4553571428571], [185.0, 153.9999999999999], [186.0, 151.18018018018017], [187.0, 156.27659574468086], [188.0, 160.7600000000001], [189.0, 160.74025974025975], [190.0, 168.5405405405406], [191.0, 172.6], [192.0, 195.1666666666667], [193.0, 174.1764705882353], [194.0, 176.96428571428572], [195.0, 172.14285714285714], [196.0, 182.17241379310346], [197.0, 188.37037037037038], [198.0, 195.3396226415094], [199.0, 200.13114754098362], [200.0, 196.757281553398], [201.0, 188.04166666666666], [202.0, 179.16666666666669], [203.0, 170.92727272727274], [204.0, 165.14285714285714], [1.0, 8.0]], "isOverall": false, "label": "Products", "isController": false}, {"data": [[122.52141666666655, 105.36208333333366]], "isOverall": false, "label": "Products-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 204.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 120776.0, "minX": 1.797303699E12, "maxY": 1925745.0, "series": [{"data": [[1.797303701E12, 1925745.0], [1.7973037E12, 1768586.0], [1.797303699E12, 1717823.0], [1.797303709E12, 756155.0], [1.797303708E12, 1790777.0], [1.797303707E12, 1772946.0], [1.797303706E12, 1762434.0], [1.797303705E12, 1801297.0], [1.797303704E12, 1750827.0], [1.797303703E12, 1848443.0], [1.797303702E12, 1725072.0]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.797303701E12, 304792.0], [1.7973037E12, 284704.0], [1.797303699E12, 274784.0], [1.797303709E12, 120776.0], [1.797303708E12, 285696.0], [1.797303707E12, 280240.0], [1.797303706E12, 285448.0], [1.797303705E12, 287432.0], [1.797303704E12, 277264.0], [1.797303703E12, 296608.0], [1.797303702E12, 278256.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 1.797303709E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 46.37184115523471, "minX": 1.797303699E12, "maxY": 170.05208333333312, "series": [{"data": [[1.797303701E12, 67.55492270138329], [1.7973037E12, 57.99477351916379], [1.797303699E12, 46.37184115523471], [1.797303709E12, 83.29363449691996], [1.797303708E12, 170.05208333333312], [1.797303707E12, 155.75398230088487], [1.797303706E12, 145.57515204170275], [1.797303705E12, 126.43226919758413], [1.797303704E12, 115.84794275491952], [1.797303703E12, 95.79515050167213], [1.797303702E12, 82.63368983957221]], "isOverall": false, "label": "Products", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 1000, "maxX": 1.797303709E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 46.34205776173288, "minX": 1.797303699E12, "maxY": 170.0503472222224, "series": [{"data": [[1.797303701E12, 67.55248169243289], [1.7973037E12, 57.98693379790942], [1.797303699E12, 46.34205776173288], [1.797303709E12, 83.29158110882959], [1.797303708E12, 170.0503472222224], [1.797303707E12, 155.7477876106195], [1.797303706E12, 145.5682015638575], [1.797303705E12, 126.4288179465056], [1.797303704E12, 115.84436493738816], [1.797303703E12, 95.79096989966563], [1.797303702E12, 82.63101604278089]], "isOverall": false, "label": "Products", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 1000, "maxX": 1.797303709E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.797303699E12, "maxY": 0.9990974729241886, "series": [{"data": [[1.797303701E12, 0.07241659886086255], [1.7973037E12, 0.12543554006968655], [1.797303699E12, 0.9990974729241886], [1.797303709E12, 0.0], [1.797303708E12, 0.016493055555555608], [1.797303707E12, 0.02123893805309732], [1.797303706E12, 0.03996524761077322], [1.797303705E12, 0.027610008628127684], [1.797303704E12, 0.06082289803220035], [1.797303703E12, 0.04180602006688965], [1.797303702E12, 0.05080213903743306]], "isOverall": false, "label": "Products", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 1000, "maxX": 1.797303709E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 3.0, "minX": 1.797303699E12, "maxY": 297.0, "series": [{"data": [[1.797303701E12, 179.0], [1.7973037E12, 146.0], [1.797303699E12, 292.0], [1.797303709E12, 215.0], [1.797303708E12, 297.0], [1.797303707E12, 241.0], [1.797303706E12, 291.0], [1.797303705E12, 209.0], [1.797303704E12, 253.0], [1.797303703E12, 214.0], [1.797303702E12, 179.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.797303701E12, 24.0], [1.7973037E12, 15.0], [1.797303699E12, 3.0], [1.797303709E12, 3.0], [1.797303708E12, 80.0], [1.797303707E12, 109.0], [1.797303706E12, 82.0], [1.797303705E12, 66.0], [1.797303704E12, 54.0], [1.797303703E12, 41.0], [1.797303702E12, 34.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.797303701E12, 91.0], [1.7973037E12, 86.0], [1.797303699E12, 65.0], [1.797303709E12, 121.0], [1.797303708E12, 212.70000000000005], [1.797303707E12, 187.0], [1.797303706E12, 177.79999999999995], [1.797303705E12, 154.0], [1.797303704E12, 157.0], [1.797303703E12, 121.29999999999995], [1.797303702E12, 109.70000000000005]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.797303701E12, 112.40000000000009], [1.7973037E12, 115.50999999999999], [1.797303699E12, 91.73000000000025], [1.797303709E12, 157.44000000000005], [1.797303708E12, 260.94000000000005], [1.797303707E12, 222.0], [1.797303706E12, 220.0], [1.797303705E12, 193.0], [1.797303704E12, 192.6199999999999], [1.797303703E12, 156.05999999999995], [1.797303702E12, 135.76999999999998]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.797303701E12, 66.0], [1.7973037E12, 55.0], [1.797303699E12, 45.0], [1.797303709E12, 85.0], [1.797303708E12, 165.0], [1.797303707E12, 154.0], [1.797303706E12, 143.0], [1.797303705E12, 126.0], [1.797303704E12, 112.0], [1.797303703E12, 93.0], [1.797303702E12, 82.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.797303701E12, 97.0], [1.7973037E12, 98.0], [1.797303699E12, 71.0], [1.797303709E12, 127.59999999999997], [1.797303708E12, 232.69999999999982], [1.797303707E12, 200.0], [1.797303706E12, 189.0], [1.797303705E12, 165.0], [1.797303704E12, 167.0], [1.797303703E12, 131.0], [1.797303702E12, 119.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 1.797303709E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 45.0, "minX": 487.0, "maxY": 165.0, "series": [{"data": [[1108.0, 45.0], [1148.0, 55.0], [1122.0, 82.0], [1118.0, 112.0], [1151.0, 143.0], [1130.0, 154.0], [1196.0, 93.0], [1159.0, 126.0], [1152.0, 165.0], [1229.0, 66.0], [487.0, 85.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 1229.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 45.0, "minX": 487.0, "maxY": 165.0, "series": [{"data": [[1108.0, 45.0], [1148.0, 55.0], [1122.0, 82.0], [1118.0, 112.0], [1151.0, 143.0], [1130.0, 154.0], [1196.0, 93.0], [1159.0, 126.0], [1152.0, 165.0], [1229.0, 66.0], [487.0, 85.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 1229.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 358.0, "minX": 1.797303699E12, "maxY": 1238.0, "series": [{"data": [[1.797303701E12, 1238.0], [1.7973037E12, 1165.0], [1.797303699E12, 1170.0], [1.797303709E12, 358.0], [1.797303708E12, 1088.0], [1.797303707E12, 1148.0], [1.797303706E12, 1168.0], [1.797303705E12, 1177.0], [1.797303704E12, 1143.0], [1.797303703E12, 1201.0], [1.797303702E12, 1144.0]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 1.797303709E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 487.0, "minX": 1.797303699E12, "maxY": 1229.0, "series": [{"data": [[1.797303701E12, 1229.0], [1.7973037E12, 1148.0], [1.797303699E12, 1108.0], [1.797303709E12, 487.0], [1.797303708E12, 1152.0], [1.797303707E12, 1130.0], [1.797303706E12, 1151.0], [1.797303705E12, 1159.0], [1.797303704E12, 1118.0], [1.797303703E12, 1196.0], [1.797303702E12, 1122.0]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 1.797303709E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 487.0, "minX": 1.797303699E12, "maxY": 1229.0, "series": [{"data": [[1.797303701E12, 1229.0], [1.7973037E12, 1148.0], [1.797303699E12, 1108.0], [1.797303709E12, 487.0], [1.797303708E12, 1152.0], [1.797303707E12, 1130.0], [1.797303706E12, 1151.0], [1.797303705E12, 1159.0], [1.797303704E12, 1118.0], [1.797303703E12, 1196.0], [1.797303702E12, 1122.0]], "isOverall": false, "label": "Products-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 1000, "maxX": 1.797303709E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 487.0, "minX": 1.797303699E12, "maxY": 1229.0, "series": [{"data": [[1.797303701E12, 1229.0], [1.7973037E12, 1148.0], [1.797303699E12, 1108.0], [1.797303709E12, 487.0], [1.797303708E12, 1152.0], [1.797303707E12, 1130.0], [1.797303706E12, 1151.0], [1.797303705E12, 1159.0], [1.797303704E12, 1118.0], [1.797303703E12, 1196.0], [1.797303702E12, 1122.0]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 1000, "maxX": 1.797303709E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

