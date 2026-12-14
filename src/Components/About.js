import React, { Component } from "react";
import { Container, Grid, List } from "semantic-ui-react";
import { getDivider, getTitle } from "./Common";

const CONSOLEME_URL = "https://github.com/Netflix/consoleme";
const WEEP_URL = "https://github.com/Netflix/weep";
const CVE_2024_URL = "https://github.com/Netflix/consoleme/security/advisories/GHSA-3783-62vc-jr7x";
const CVE_2026_URL = "https://github.com/advisories/ghsa-8r8j-gfhg-fw38"
const IND379_VIDEO_URL = "https://www.youtube.com/watch?v=VZPGkBVRnzA";
const NFX401_SLIDES_URL = "https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/nfx/NFX401_Practical-IAM-abstractions-Self-service-without-the-JSON.pdf";

class About extends Component {
  render() {
    return (
      <section id="about">
        <Grid stackable>
          {getTitle("Summary")}
          {getDivider()}
          <Grid.Row columns={"1"}>
            <Grid.Column>
              <Container textAlign="left" style={{ fontSize: "20px" }}>
                <p>
                  I am a{" "}
                  <span style={{ color: "#ffffff", fontWeight: 600 }}>
                    Senior Cloud Security Software Engineer
                  </span>{" "}
                  specializing in securing large-scale AWS environments, building
                  self-service IAM control planes, and uncovering critical infrastructure
                  vulnerabilities. I operate at the intersection of software engineering and offensive security—building self-service cloud infrastructure that lets thousands of engineers ship rapidly while giving security teams centralized visibility and automated guardrails.
                </p>
                <List bulleted relaxed>
                  <List.Item>
                    <span style={{ color: "#ffffff", fontWeight: 600 }}>
                      Cloud Identity &amp; Access at Scale:
                    </span>{" "}
                    Lead engineer and roadmap owner for Netflix&apos;s internal IAM control
                    plane,{" "}
                    <a href={CONSOLEME_URL} target="_blank" rel="noreferrer">
                      ConsoleMe
                    </a>
                    , and{" "}
                    <a href={WEEP_URL} target="_blank" rel="noreferrer">
                      Weep
                    </a>
                    —securing 1,400+ AWS accounts, 40,000+ IAM roles, and 7,000+ developers
                    with automated guardrails and scoped human/agentic credentials.
                  </List.Item>
                  <List.Item>
                    <span style={{ color: "#ffffff", fontWeight: 600 }}>
                      Vulnerability Research &amp; Red Teaming:
                    </span>{" "}
                    Uncovered multiple critical (P0) vulnerabilities—including{" "}
                    <a href={CVE_2024_URL} target="_blank" rel="noreferrer">
                      CVE-2024-5023
                    </a>{" "}
                    (CVSS 9.6) and{" "}
                    <a href={CVE_2026_URL} target="_blank" rel="noreferrer">
                      CVE-2026-25534
                    </a>{" "}
                    (CVSS 9.1)—through source code review, fuzzing, static analysis, and
                    internal Red Team engagements.
                  </List.Item>
                  <List.Item>
                    <span style={{ color: "#ffffff", fontWeight: 600 }}>
                      Technical Leadership &amp; Mentorship:
                    </span>{" "}
                    Defined product roadmaps for cloud security workflows, led zero-downtime
                    cross-organizational framework migrations (100% adoption), and mentored
                    interns, junior engineers, and peers through 1:1 guidance and org-wide
                    vulnerability deep-dives.
                  </List.Item>

                  <List.Item>
                    <span style={{ color: "#ffffff", fontWeight: 600 }}>
                      Industry Speaking:
                    </span>{" "}
                    Multiple-time AWS re:Invent speaker (
                    <a href={IND379_VIDEO_URL} target="_blank" rel="noreferrer">
                      IND379
                    </a>
                    ,{" "}
                    <a href={NFX401_SLIDES_URL} target="_blank" rel="noreferrer">
                      NFX401
                    </a>
                    ) sharing practical patterns for multi-account IAM abstractions, ABAC, and
                    automated least privilege.
                  </List.Item>
                </List>
              </Container>

            </Grid.Column>
          </Grid.Row>
        </Grid>
      </section>
    );
  }
}


export default About;
