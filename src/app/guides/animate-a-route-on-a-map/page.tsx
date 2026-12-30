import Link from "next/link";
import { getGuide } from "@/lib/guides";
import { GuideArticle, guideMetadata } from "../GuideArticle";
import { Snapshot } from "../Snapshot";
import { RouteDemo } from "./RouteDemo";

const guide = getGuide("animate-a-route-on-a-map");
export const metadata = guideMetadata(guide);

const chapters = [
  ["frame", "Frame the trip"],
  ["draw", "Draw the route"],
  ["edit", "Shape the path"],
  ["motion", "Set the timing"],
  ["vehicle", "Add a vehicle"],
  ["checkpoint", "Switch in Bern"],
  ["camera", "Follow the journey"],
  ["export", "Preview and export"],
  ["tips", "Tips"],
  ["faq", "FAQ"],
];

export default function RouteGuide() {
  return (
    <GuideArticle
      guide={guide}
      chapters={chapters}
      intro="Drive from Geneva to Bern, then catch a train to Zurich. Play the finished trip, then recreate it in Chizu with three points and one checkpoint."
      action="Animate your first route"
      hero={<RouteDemo />}
    >
      <h2>What you’ll need</h2>
      <p>
        <Link href="/download">Download Chizu</Link> for Windows or Linux.
        Animated Path is available in version 0.0.5 and later. You can draw the
        whole trip on the map without importing a route file.
      </p>
      <h2 id="frame">
        <span>1</span>Frame the trip
      </h2>
      <p>
        Click <strong>New project</strong>, name it and click{" "}
        <strong>Next</strong>. Choose <strong>Terrain</strong> and click{" "}
        <strong>Create</strong>. Select 16:9 for a widescreen video or 9:16 for
        a vertical one.
      </p>
      <p>
        Zoom in on Switzerland. To get the slight tilt shown here, right-drag
        vertically. Leave room below Geneva for the car and above Zurich for the
        train. Click <strong>+ Add key frame</strong> at 0:00 to save the view.
      </p>
      <Snapshot
        file="route/frame"
        alt="A widescreen Terrain map of Switzerland with the first camera keyframe at zero seconds."
        crop={[0, 0, 640, 335]}
        marks={[
          [
            431,
            42,
            489,
            32,
            "Check the aspect ratio and map style in the sidebar.",
          ],
          [
            65,
            190,
            104,
            224,
            "Find Geneva at the southwestern end of Lake Geneva. Keep the whole lake in view.",
          ],
          [
            118,
            308,
            65,
            317,
            "The diamond at 0:00 confirms that the opening view is saved.",
          ],
        ]}
      />
      <h2 id="draw">
        <span>2</span>Draw through all three cities
      </h2>
      <p>
        Open <strong>Animation</strong> in the sidebar and choose{" "}
        <strong>Animated Path</strong>. Select <strong>Pen</strong> above the
        map.
      </p>
      <Snapshot
        file="route/draw"
        alt="Animated Path selected in the sidebar and Pen active in the map toolbar."
        crop={[65, 0, 575, 147]}
        marks={[
          [
            443,
            94,
            486,
            120,
            "Choose Animated Path to bring up the drawing tools.",
          ],
          [208, 66, 182, 28, "Select Pen to place stops one by one."],
        ]}
      />
      <p>
        Click Geneva, Bern and Zurich in that order, then press{" "}
        <strong>Enter</strong>. Clicking Bern gives you a point where you can
        change vehicles later.
      </p>
      <p>
        Press Backspace to undo the last point while drawing. If Zurich is
        outside the frame, hold Space and drag to pan, then release Space to
        keep drawing.
      </p>
      <Snapshot
        file="route/draw"
        alt="The Pen tool with three points running from southwest to northeast across Switzerland."
        crop={[52, 0, 372, 261]}
        marks={[
          [87, 195, 105, 223, "Start at Geneva, just below the lake."],
          [236, 81, 248, 119, "Click Bern near the middle of the frame."],
          [
            386,
            97,
            351,
            77,
            "Finish at Zurich, then press Enter or click Done.",
          ],
        ]}
      />
      <h2 id="edit">
        <span>3</span>Shape the path
      </h2>
      <p>
        The straight line crosses Lake Geneva. Choose <strong>Select</strong>{" "}
        and click the route. Drag the first diamond up and left until the orange
        line runs along the northern shore. The three white circles should stay
        in place.
      </p>
      <Snapshot
        file="route/edit"
        alt="The first segment bends north around Lake Geneva, with the middle point still at Bern."
        crop={[50, 38, 346, 220]}
        marks={[
          [
            111,
            99,
            150,
            123,
            "The teal diamond controls the bend. It can sit away from the line.",
          ],
          [
            284,
            150,
            253,
            127,
            "The white circle marks Bern. Drag it only if you want to move the stop.",
          ],
        ]}
      />
      <p>
        Set <strong>Smoothness</strong> to about 65% to soften the turn through
        Bern. This slider affects the entire route.
      </p>
      <h2 id="motion">
        <span>4</span>Set the timing and line style
      </h2>
      <p>
        Choose <strong>Draw</strong> under Path effect so the line appears as
        the vehicle moves. Set <strong>Duration</strong> to 6 seconds and{" "}
        <strong>Easing</strong> to Linear. Under Appearance, try a solid orange
        line about 5 px thick so it stands out against the terrain.
      </p>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <Snapshot
          file="route/motion"
          alt="Draw effect with a six-second duration and linear easing."
          crop={[417, 80, 223, 150]}
          marks={[
            [
              451,
              141,
              493,
              161,
              "Choose Draw so the line grows behind the vehicle.",
            ],
            [451, 203, 493, 196, "Set six seconds of travel time."],
          ]}
        />
        <Snapshot
          file="route/appearance"
          alt="Appearance settings showing orange, 5 px thickness and a solid line."
          crop={[417, 80, 223, 150]}
          marks={[
            [
              451,
              112,
              492,
              112,
              "Keep the orange line color and set thickness to 5 px.",
            ],
            [451, 188, 493, 205, "Select Solid for a continuous line."],
          ]}
        />
      </div>
      <h2 id="vehicle">
        <span>5</span>Start with a car
      </h2>
      <p>
        Under <strong>Moving object</strong>, choose <strong>Car</strong>.
        Adjust Object size until the car is easy to see without covering the
        next stop. Leave <strong>Show path</strong> on to see the line behind
        it.
      </p>
      <Snapshot
        file="route/car"
        alt="The red pickup at Geneva with Car selected in the vehicle picker."
        crop={[42, 56, 598, 214]}
        marks={[
          [
            194,
            219,
            136,
            225,
            "The pickup appears at the first point, facing Bern.",
          ],
          [568, 78, 598, 103, "Select Car in the top row."],
          [
            451,
            182,
            493,
            201,
            "Try 140% for this view. Leave space around the truck.",
          ],
        ]}
      />
      <h2 id="checkpoint">
        <span>6</span>Switch to a train in Bern
      </h2>
      <p>
        Click the white circle at Bern. The point toolbar appears just below the
        drawing tools. Choose <strong>Add checkpoint</strong>.
      </p>
      <Snapshot
        file="route/point"
        alt="Point 2 selected on the map with the Add checkpoint button above it."
        crop={[96, 0, 292, 174]}
        marks={[
          [
            285,
            147,
            253,
            127,
            "Select the middle point, where the two segments meet.",
          ],
          [
            197,
            76,
            221,
            51,
            "Check that the toolbar says Point 2 before adding the checkpoint.",
          ],
        ]}
      />
      <p>
        Look for <strong>Checkpoint · Point 2</strong> in the sidebar. Choose{" "}
        <strong>Train</strong> and set its size to 180%. These changes apply
        from Bern onward. The car still starts in Geneva.
      </p>
      <Snapshot
        file="route/checkpoint"
        alt="A blue train at Bern and Train selected in the settings for checkpoint 2."
        crop={[128, 0, 512, 237]}
        marks={[
          [
            441,
            80,
            491,
            60,
            "This heading tells you which stop you’re editing.",
          ],
          [604, 211, 572, 188, "Choose Train in the bottom row."],
          [
            219,
            79,
            240,
            109,
            "The train appears at Bern. Use Edit starting vehicle if you need to change the car.",
          ],
        ]}
      />
      <p>
        Chizu adds a 0.8-second pause for the switch. The full clip now lasts
        6.8 seconds, including the six seconds of travel.
      </p>
      <h2 id="camera">
        <span>7</span>Choose how the camera moves
      </h2>
      <p>
        Click <strong>Edit starting vehicle</strong> to leave the checkpoint
        settings. Scroll down to <strong>Camera tracking</strong>. For the
        overview in the video, keep <strong>Off · Use keyframes</strong>. To try
        a closer shot, zoom in first and then choose <strong>Follow</strong>.
      </p>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <Snapshot
          file="route/camera"
          alt="Camera tracking set to Off · Use keyframes."
          crop={[419, 149, 221, 77]}
          marks={[
            [
              452,
              181,
              492,
              199,
              "Off keeps your opening view when you have just one keyframe.",
            ],
          ]}
        />
        <Snapshot
          file="route/follow"
          alt="Camera tracking set to Follow."
          crop={[419, 149, 221, 77]}
          marks={[
            [
              452,
              181,
              492,
              199,
              "Follow uses your current zoom and tilt, then moves with the vehicle.",
            ],
          ]}
        />
      </div>
      <p>
        Here’s the same moment, 1.6 seconds into the trip, with each setting.
      </p>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <Snapshot
          file="route/wide"
          alt="The pickup left of center in the wide view, with both ends of the trip in frame."
          crop={[0, 0, 480, 270]}
          marks={[
            [70, 130, 127, 148, "Fixed view. The car moves across the frame."],
          ]}
        />
        <Snapshot
          file="route/tracked"
          alt="The pickup centered above Lake Geneva as the camera follows it at a closer zoom."
          crop={[0, 0, 480, 270]}
          marks={[
            [
              313,
              104,
              270,
              122,
              "Follow with a closer zoom. The map moves beneath the car.",
            ],
          ]}
        />
      </div>
      <h2 id="export">
        <span>8</span>Preview and export your MP4
      </h2>
      <p>
        Scroll to the bottom of the sidebar and click{" "}
        <strong>Preview animation</strong>. Watch the stop in Bern. When you’re
        happy with the timing, put the playhead at 0:00 and click{" "}
        <strong>Add to Timeline</strong>. Only paths on the timeline appear in
        your video.
      </p>
      <Snapshot
        file="route/actions"
        alt="Preview animation and Add to Timeline at the bottom of the Animated Path settings."
        crop={[330, 265, 310, 115]}
        marks={[
          [448, 299, 494, 328, "Preview the route before adding the clip."],
          [446, 352, 494, 354, "Add the finished path to the timeline."],
        ]}
      />
      <p>
        Press Play. Look for the yellow flag in the <strong>Paths</strong> row.
        When the playhead crosses it, the pickup should stop and the train
        should take its place.
      </p>
      <Snapshot
        file="route/timeline"
        alt="A Draw clip with a yellow checkpoint marker and the playhead just beyond the stop."
        crop={[0, 237, 308, 124]}
        marks={[
          [53, 251, 21, 280, "Play the timeline from the beginning."],
          [94, 310, 131, 338, "The yellow flag marks the switch in Bern."],
          [201, 256, 162, 283, "Click the download icon to open Export."],
        ]}
      />
      <p>
        Choose the resolution and frame rate, then click{" "}
        <strong>Export video</strong>. The example below shows the Pro options.
        Free exports use 480p and include a watermark.
      </p>
      <Snapshot
        file="route/export"
        alt="The Export video dialog showing a 6.8-second widescreen MP4, with 1080p and 60 FPS selected."
        crop={[143, 61, 345, 254]}
        marks={[
          [179, 135, 218, 156, "Choose 480p or 1080p."],
          [180, 220, 218, 235, "Choose 30 or 60 frames per second."],
          [462, 258, 420, 276, "Export the MP4."],
        ]}
      />
      <h2 id="tips">Tips for other journeys</h2>
      <ul>
        <li>
          For a direct flight, choose <strong>Arc</strong>, click the two
          airports and drag the diamond to shape the curve. Pick Airplane and
          set its cruising altitude. Takeoff and landing happen automatically.
        </li>
        <li>
          For a winding walk, trace the route with <strong>Freehand</strong> and
          smooth out small bumps afterward.
        </li>
        <li>
          For several routes leaving one city, keep <strong>Snap</strong> on and
          start each route at the same endpoint.
        </li>
        <li>
          To introduce the destination,{" "}
          <Link href="/guides/highlight-country-map-video">
            highlight the country
          </Link>{" "}
          as the vehicle arrives.
        </li>
      </ul>
      <h2 id="faq">Frequently asked questions</h2>
      <details>
        <summary>
          <strong>Can I add a stop after drawing the route?</strong>
        </summary>
        <p>
          Yes. With Select active, click the line to insert a point. Select that
          point and click Add checkpoint.
        </p>
      </details>
      <details>
        <summary>
          <strong>Can I show just the vehicle?</strong>
        </summary>
        <p>
          Turn off Show path. The thin guide you see while editing stays out of
          the exported video.
        </p>
      </details>
      <details>
        <summary>
          <strong>Why did my drawing disappear?</strong>
        </summary>
        <p>
          Open Animated Path and look for Recover drawing under Select. If you
          saved a drawing without adding it to the timeline, you can reopen it
          there. The × button discards changes since you opened the tool or last
          added a clip.
        </p>
      </details>
    </GuideArticle>
  );
}
