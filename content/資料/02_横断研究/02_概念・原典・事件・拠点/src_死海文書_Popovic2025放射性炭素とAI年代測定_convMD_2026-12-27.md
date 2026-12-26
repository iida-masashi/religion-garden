---
原典URL: https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185
取得日: 2026-12-27
取得経路: convMD
エビデンス水準: 査読付き学術論文原文（PLOS ONE 2025）
---

> convMD取得テキストであり、原典そのものではない。

---
---
title: "Dating ancient manuscripts using radiocarbon and AI-based writing style analysis"
source: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185"
created_at: "2026-12-26T21:59:04Z"
tags:
  - "web_clip"
  - "general"
author: "Mladen Popović; Maruf A Dhali; Lambert Schomaker; Johannes van der Plicht; Kaare Lund Rasmussen; Jacopo La Nasa; Ilaria Degano; Maria Perla Colombini; Eibert Tigchelaar"
published_at: "2025-06-04"
---

## Figures

## Abstract

Determining by means of palaeography the chronology of ancient handwritten manuscripts such as the Dead Sea Scrolls is essential for reconstructing the evolution of ideas, but there is an almost complete lack of date-bearing manuscripts. To overcome this problem, we present Enoch, an AI-based date-prediction model, trained on the basis of 24 <sup>14</sup>C-dated scroll samples. By applying Bayesian ridge regression on angular and allographic writing style feature vectors, Enoch could predict <sup>14</sup>C-based dates with varied mean absolute errors (MAEs) of 27.9 to 30.7 years. In order to explore the viability of the character-shape based dating approach, the trained Enoch model then computed date predictions for 135 non-dated scrolls, aligning with 79% in palaeographic post-hoc evaluation. The <sup>14</sup>C ranges and Enoch’s style-based predictions are often older than traditionally assumed palaeographic estimates, leading to a new chronology of the scrolls and the re-dating of ancient Jewish key texts that contribute to current debates on Jewish and Christian origins.

**Citation:** Popović M, Dhali MA, Schomaker L, van der Plicht J, Lund Rasmussen K, La Nasa J, et al.  (2025) Dating ancient manuscripts using radiocarbon and AI-based writing style analysis. PLoS One 20(6):
           e0323185.
        
        https://doi.org/10.1371/journal.pone.0323185

**Editor:** Carlos P. Odriozola, Universidad de Sevilla, SPAIN

**Received:** November 21, 2024; **Accepted:** April 3, 2025; **Published:**  June 4, 2025

**Copyright:**  © 2025 Popović et al. This is an open access article distributed under the terms of the [Creative Commons Attribution License](http://creativecommons.org/licenses/by/4.0/), which permits unrestricted use, distribution, and reproduction in any medium, provided the original author and source are credited.

**Data Availability:** All data, code, and test film associated with this article are publicly available on Zenodo with the following DOIs: - Data and prediction plots (v3): [https://doi.org/10.5281/zenodo.10998958](https://doi.org/10.5281/zenodo.10998958). - Code and feature files (v6): [https://doi.org/10.5281/zenodo.13319794](https://doi.org/10.5281/zenodo.13319794). - Film (see details in [S7 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s007)): [https://doi.org/10.5281/zenodo.8167946](https://doi.org/10.5281/zenodo.8167946).

**Funding:** This project has received funding by the European Research Council under the European Union’s Horizon 2020 research and innovation programme under grant agreement no. 640497 (HandsandBible). The funding was received by M. Popović. The funders had no role in study design, data collection and analysis, decision to publish, or preparation of the manuscript.

**Competing interests:**  The authors have declared that no competing interests exist.

## 1 Introduction

The discovery of the Dead Sea Scrolls from ancient Judaea fundamentally transformed our knowledge of Jewish and Christian origins \[[1](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref001)\]. Determining the chronology of these handwritten manuscripts, mostly written in Aramaic/Hebrew script, is essential for reconstructing the evolution of ideas. Palaeography—the study of ancient handwriting—is used to date manuscripts on the basis of their handwriting \[[2](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref002)–[4](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref004)\] but its subjectivity and the impossibility of measuring the significance of handwriting features poses a problem \[[5](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref005), [6](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref006)\]. The model that was constructed to trace the evolution from the imperial Aramaic script (fifth and fourth centuries BCE) to the Jewish square script (first and second centuries CE) and to date scrolls and religious, cultural, and historical developments \[[7](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref007)–[10](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref010)\] is not reliably grounded. For palaeographic comparison, one requires enough date-bearing manuscripts in similar script, but date-bearing documents are hardly available among the scrolls and most scrolls have no stratigraphy in the archaeological record. Only some of the very oldest and the very youngest manuscripts have calendar dates. Inscriptions or historical hypotheses, such as a slow development of the Aramaic/Hebrew script in the third century BCE and the emergence and rapid development of a national script around the mid-second century BCE \[[8](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref008), [9](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref009), [11](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref011), [12](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref012)\], cannot compensate for the palaeographic scarcity for the centuries in between and do not enable one to reliably date the scrolls (see [S1 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s001)).

In this study, we present new <sup>14</sup>C dates derived from manuscript samples as reliable time markers to bridge the chronological gap between the fourth century BCE and the second century CE. The <sup>14</sup>C dating leads to a list of expected dates for a number of chosen manuscript fragments, though this list cannot be ordered sequentially, independent of <sup>14</sup>C. Based on the dating results for the tested samples, Enoch, named after the ancient Jewish science hero, was trained as a machine-learning-based date-prediction model applying Bayesian ridge regression on established handwriting-style descriptors. The corresponding handwritten style features in those tested manuscript images can then be used to estimate the date of undated manuscripts. Thus, Enoch reduces palaeographic subjectivity and the role of implicit knowledge by offering date predictions as probability-based options, grounded in physical (<sup>14</sup>C) and geometric (shape-based) evidences, that can aid palaeographers and historians in their decision-making and contribute to historical debates.

## 2 Integration of multiple dating methods


### 2.1 Radiocarbon dating

We performed <sup>14</sup>C dating on 30 manuscripts from 4 sites, spanning an estimated 5 centuries: 25 from the Qumran caves, 1 from Masada, 2 from the Murabba’at at caves, and 2 from the Na*h* ˙ al *H* ˙ ever caves (see Sect 2.1 in [S2 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s002)). This study is the first to apply to the scrolls, prior to <sup>14</sup>C dating, a chemical treatment specifically designed to remove fatty materials, employing solvent extraction (see Sects 2.2 and 2.7.1 in [S2 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s002)). Additional specialized analytical chemistry methods were applied before and after sample pretreatment to demonstrate that the total amount of lipid materials is below a threshold that does not significantly skew the <sup>14</sup>C date (see Sects 2.7.2–2.7.5 in [S2 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s002)). The samples were dated by two Accelerator Mass Spectrometry (AMS) machines (see Sect 2.3 in [S2 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s002)). For the relevant time range, the calibrated results are often bimodal, which is an effect of the calibration curve not being monotonous, but this issue can be solved (see Sect 2.4 in [S2 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s002) and Sects 5.6–5.7 in [S5 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s005)).

The AMS results yielded 27 valid <sup>14</sup>C dates (see Sects 2.4–2.6 in [S2 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s002) and Tables in [S1 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s001)), improving and extending the existing series of <sup>14</sup>C-dated Dead Sea Scrolls \[[13](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref013), [14](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref014)\]. In general, the <sup>14</sup>C results indicate older date ranges for individual manuscripts as well as for the emergence of the so-called ‘Hasmonaean’ and ‘Herodian’ scripts (see [S4 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s004)). [Fig 1](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone-0323185-g001) shows the comparison between the 2
 accepted calibrated ranges and traditional palaeographic estimates (in blue and red; please note that the accepted range is not the complete calibrated range; for more details, see Sect 4.2 in 

[S4 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s004) and Sect 5.6 in [S5 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s005)). Only two manuscripts have date ranges that go in the direction of a younger possible range. The <sup>14</sup>C results for most manuscripts confirm the basic distinction between older Hasmonaean-type manuscripts and younger Herodian-style manuscripts, and also between so-called ‘Archaic’ and Hasmonaean-type manuscripts. However, the <sup>14</sup>C date ranges for manuscripts traditionally considered Hasmonaean and Herodian are quite differently distributed throughout the timeline. As can be seen in [Fig 1](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone-0323185-g001) (in blue), Hasmonaean-type manuscripts are all grouped together in a narrower part of the timeline but Herodian-type manuscripts are more spread across the timeline, extending from the second century CE all the way back to the second century BCE (see Sects 4.1.1–4.1.3 in [S4 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s004)). The validated <sup>14</sup>C results represent a data set that will be used in the next stage.

Blue bars indicate (accepted) 2
 calibrated ranges 

<sup>14</sup>C, green indicates Enoch, red refers to palaeography, and black denotes the historical date. The vertical axis contains the manuscript numbers, and the horizontal axis contains dates: BCE in negative and CE in positive. Broad palaeographic types of the samples are indicated on the right.

Sample 4Q114 is one of the most significant findings of the <sup>14</sup>C results. The manuscript preserves Daniel 8–11, which scholars date on literary-historical grounds to the 160s BCE \[[15](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref015), [16](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref016)\]. The accepted 2
 calibrated range for 4Q114, 230–160 BCE, overlaps with the period in which the final part of the biblical book of Daniel was presumably authored (see Sect 4.1.2 in 

[S4 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s004)).


### 2.2 Date-prediction model

The completed <sup>14</sup>C results set the stage for further manuscript dating analysis. The granularity of the <sup>14</sup>C dating is coarse due to the limited number of data points but character-shape-based analysis provides an additional information source to tap into the historical development of handwriting styles.

While it is tempting to use modern methods of deep learning, as we have done before \[[17](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref017)–[21](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref021)\], there are several arguments to not currently use such approaches for the proposed style-based date prediction on a very small data set. It was decided to let the available data speak, not depending on a pre-trained model ([S6 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s006)). Since a general, large, representative, and labeled data set is not available for the period of the scrolls, we apply dedicated pattern recognition and machine-learning models, only using the relevant scrolls data for training a date-prediction model. Given the topic’s importance, pre-trained deep transfer learning based on extraneous material may be expected to elicit valid concerns among palaeographers about the relation between the scrolls’ target data and training data from a (very) different origin and period.

We used 24 manuscripts from the <sup>14</sup>C samples with valid dates as a labeled dataset for the primary training set for Enoch (see Sects 2.4–2.6 in [S2 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s002) and Sect 4.2 in [S4 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s004)). For the data labels, we used OxCal v4.4.2 \[[22](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref022), [23](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref023)\] to obtain the raw data points for the probability distributions. This is because the <sup>14</sup>C results are not single dates, as with date-bearing documents, but represent date ranges with probability distributions. The <sup>14</sup>C data input for training Enoch consists of the probability distributions of accepted 2
 calibrated ranges. In the case of bimodal evidence, we used a Bayesian method outside the OxCal program to limit the date ranges produced from each calibration. We did this to prevent propagation of 

<sup>14</sup>C bimodality, which is an effect of the calibration curve not being monotonous (see Sect 2.4 in [S2 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s002)), to the next processing stage of training the style-based predictor. Only in the case of bimodal evidence was palaeographic domain knowledge used in training the Enoch model as it allows making a binary split in the OxCal distribution of 2
 ranges using the Heaviside function with the position of the step being placed at an innocuous low-probability point, near zero, on the curve (see Sect 5.6 in 

[S4 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s005)).

In addition to the primary training set, we created different combinations of training data to perform comparative analyses and further check the robustness of the model. These combinations include the tentative addition or omission of 4Q52, some previously tested <sup>14</sup>C samples \[[13](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref013), [14](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref014)\], date-bearing documents from the fifth–fourth centuries BCE and the second century CE (see tables in [S9 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s009) for complete lists of manuscripts), the Maresha ostracon from 176 BCE (see Sect 1.1 in [S1 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s001)). We performed cross-validation in three ways: using a train-validation split, via manuscript-image splitting for train-test sets, and through leave-one-out of the training data points.

#### 2.2.1 Deep neural networks for detection of handwritten ink-trace patterns.

For this study, the digital images of the 24 <sup>14</sup>C-dated manuscripts \[[24](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref024), [25](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref025)\] underwent multiple preprocessing measures to become suitable for pattern recognition-based techniques. It should be noted that the images are extremely difficult to work with (some examples can be seen in illustration 9 in [S5 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s005) and illustration 22 in [S7 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s007); see also Sect 7.1 in [S7 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s007)). We are not dealing with digitally encoded text but with pixel images of highly degraded manuscripts as input.

We utilize multispectral band images of each fragment and employ BiNet \[[26](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref026)\], an artificial neural network based on an encoder-decoder U-net architecture designed to binarize the diverse range of scroll images, to generate a three-channel image. The resulting binarized images consist solely of black foreground pixels (ink) against a white background, ensuring that subsequent style analyses focus exclusively on the handwritten patterns while minimizing inadvertent matches due to material-texture attributes. We further correct the rotation of the binarized images and divide them into multiple parts to maintain a balanced distribution of handwritten characters within each new image. No extraneous image material was used to train this binarization method.

Thus, we obtained a data set of 75 images from the 24 <sup>14</sup>C-dated manuscripts. The image samples typically contain 150–200 characters, which has been shown to be sufficient for the comparable task of writer identification \[[27](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref027)\].

#### 2.2.2 Extracting features for style attribution.

In this study, ‘style’ is not related to textual content or wording. For characterizing the handwritten shapes, small shapes along the ink trace are used, largely uncoupled from the textual content, because we want to avoid spurious matches or date predictions on the basis of textual content. Once the training images were available, we could perform feature extraction techniques to translate handwriting patterns into feature vectors. The feature vectors relate directly to the shape-based evidence of the ink traces in the manuscripts and have a solid basis in writer identification \[[28](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref028)–[30](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref030)\] and document dating \[[31](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref031), [32](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref032)\]. We extract features from both the allographic and textural levels of characters \[[6](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref006)\]. An overview of machine-learning methods can be found in \[[33](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref033)\].

The allographic method uses a self-organized character map obtained using a Kohonen neural network. As an example, this allographic codebook feature allows for a 93% (
%) accuracy classification of the scripts ‘Hasmonaean’ vs. ‘Herodian’, using PCA, on 590 labeled manuscripts, results averaged over 32 random odd/even splits for training/testing \[

[34](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref034)\]. The textural method uses statistical pattern recognition on angular information. The ‘hinge’ method for estimating the curvature distribution has been used extensively in writer verification and dating studies \[[30](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref030), [31](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref031), [35](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref035)\]. Whereas the allographic feature addresses stylistic elements at the character level, the ‘hinge’ method concerns a micro-level feature directly related to the original writing activity that yielded the curvature of the ink trace. Therefore, we make a weighted combination of textural and allographic features to obtain an adjoined feature vector for each manuscript image. Such a feature vector constitutes the input data to Enoch.

#### 2.2.3 Bayesian ridge regression.

Due to the limited size of the data set, we cannot employ high-parametric models like period-specific temporal codebooks \[[32](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref032)\]. Instead, we utilize conditional modeling with Bayesian ridge regression \[[36](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref036)\] (see Sect 5.6 in [S5 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s005)). This approach applies Bayesian inference to estimate model parameters for date prediction. By placing a prior distribution on the parameters and updating it with observed data using Bayes’ rule, we obtain the posterior distribution of the parameters and predicted dates. The Bayesian approach is chosen because our target output data represents probability curves for <sup>14</sup>C dates (i.e., a vector) containing the accepted 2
 calibrated ‘OxCal’ ranges. This probabilistic approach enables us to incorporate all available information while maintaining interpretability. Moreover, instead of producing a single number for the estimated date of a sample, it provides a posterior distribution that allows us to assess the uncertainty associated with the estimated dates. Additionally, Enoch is able to provide error margins for predictions on unseen data. Regarding data balance, we used two methods to compensate for the imbalanced distribution of the training data over different periods (see Sect 5.7 in 

[S5 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s005)).

## 3 Validating Enoch

We used 62 images of the data set of 75 images from the 24 <sup>14</sup>C-dated manuscripts to train Enoch. We then validated Enoch in two ways. The remaining 13 images were passed as unseen test data to cross-validate the robustness and reliability of Enoch’s performance. The prediction of these 13 images by Enoch gives an 85.14% overlap to the original <sup>14</sup>C probability distributions (see tables in [S9 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s009)). We also performed validation by leave-one-out tests (see Sect 5.9.1 in [S5 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s005)). [Fig 1](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone-0323185-g001) (in green) also shows the results of cross-validation and leave-one-out tests for training Enoch. The choice for the bandwidths (2
 date ranges for 

<sup>14</sup>C, 1
 uncertainties of the ridge regression for style-based predictions) is based on the intrinsic reliability of the two information sources. 

<sup>14</sup>C date ranges are evidently superior to style-based predictions.

Regarding the differences between the <sup>14</sup>C date ranges and Enoch’s script style-based estimates, the mean absolute error (MAE) is 30.7 years. The MAE drops to 27.9 years when minor peaks are ignored (see illustration 26 in [S8 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s008)). Minor peaks concern small secondary peaks in 12 cases, which are mostly smaller than  of maximum peak value except for two exceptions (

 in 4Q2 and 

 in 4Q416; see tables in 

[S5 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s005)). In manuscript dating, MAE is commonly used \[[37](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref037)\] for evaluation of a regression method. The difference with rms error is limited \[[38](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref038)\]. With the chosen 2
 (

<sup>14</sup>C) and 1
 (AI) bandwidths, the error for the leftmost margin is 6.4 years while for the rightmost margin it equals –38.4 years, indicating that Enoch’s style-based estimate range ends earlier than the 

<sup>14</sup>C range. For each sample, the date ranges of the two information sources have partial to full overlap with an average of . For Ithaca \[

[39](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref039)\], AI and epigraphy were similarly used as two heterogeneous information sources to predict dates for ancient Greek inscriptions. Their prediction provides an average distance of 29.3 years from the target dating brackets, with a median distance of 3 years based on the totality of texts. We also aim for date prediction, but, unlike Ithaca, we utilize three information sources: <sup>14</sup>C, shape-based writing style analysis (AI), and palaeography, the latter only in the case of bimodal <sup>14</sup>C evidence.

Qualitatively, Enoch’s style-based predictions largely follow the <sup>14</sup>C results, even though the validation samples (rows) are in no way present in the training data. In the range 300–50 BCE, Enoch’s estimates provide an improved granularity compared to <sup>14</sup>C. For samples 5/6Hev1b, Mas1k, and XHev/Se2, the style-based estimate is earlier and more uncertain. However, all of them overlap with <sup>14</sup>C estimates. Interestingly, although 5/6Hev1b has the widest predicted range from Enoch, the palaeographic estimate still falls within the overlap region. In addition, 11Q5 shows that in the late date range, a fairly certain style-based date estimate above 100 CE can also be achieved. This may go against historical reconstructions according to which the scrolls were hidden in the Qumran caves before the summer of 68 CE \[[40](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref040)\]. Yet, we did not impose here a chronological limit on the model, because of the <sup>14</sup>C result for 11Q5, and in order to examine the possibility of style continuation after 70 CE.

[Fig 1](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone-0323185-g001) shows the general result that, on average, <sup>14</sup>C date ranges and Enoch’s predictions indicate older dates than traditional palaeographic estimates. Only 4Q201 and 11Q5 have older palaeographic date estimates, although there is an overlap with the <sup>14</sup>C results (see Sect 4.1.1 in [S4 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s004)).

## 4 Exploration of style-based dating on unseen manuscripts

The general recipe for Enoch’s analysis of manuscript images is presented in [Table 1](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone-0323185-t001). Before applying this to other previously undated scrolls, we first tried out a known mediaeval benchmark data set of charters, MPS \[[32](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref032)\], with success \[[41](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref041)\]. We then applied the trained Enoch model to a collection of 135 unseen manuscripts from the ca. 1000 Dead Sea Scrolls to explore the viability of style-based dating at this stage ([S7 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s007)). Enoch, thus, produces an empirical evaluation which modifies a previously uniform date expectancy distribution to a curvilinear distribution with some dates becoming more likely, others becoming less likely for a sample. Like the OxCal program for <sup>14</sup>C, Enoch delivers probabilities on dates as well as the corresponding error estimates. This is advanced in comparison to older, more primitive methods which only provide, e.g., a date point as an answer. In the analysis of our results both the (1) likelihood of a date point and the (2) estimation reliability of that point need to be taken into account. These are the first published results on date estimation for this collection of manuscripts. Future research, with more data and improved images, may be directed at further validation and refinement.

[Table 2](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone-0323185-t002) summarizes the palaeographic post-hoc evaluation of Enoch’s date predictions for 135 undated manuscripts. Expert palaeographers among the article’s authors evaluated the style-based date predictions, condensing the prediction into two main categories: *realistic* and *unrealistic*, the latter subdivided into *too old* and *too young*. As can be seen in [Table 2](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone-0323185-t002), 107 (
) of the undated manuscripts were dated realistically and 28 unrealistic predictions (

) were divided between too old (

) and too young (

), according to the palaeographers (

[S7 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s007)). With this sample size, the confidence margin is  at 

. Enoch’s date prediction task is not a 50/50, binary decision task but regressive, with many possible years in the interval 300 BCE–200 CE. Assuming a coarseness of 25 years, as in the MPS project \[

[32](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref032)\], the date range would consist of 20 bins, with a  prior-probability hit rate. A success rate of 

 is unlikely to be accidental. A binomial test achieves a p-value of 4.44

*e*–12 so that the observed result is highly unlikely to have occurred by chance alone.

Previously, we demonstrated that two scribes were at work in the Great Isaiah Scroll \[[6](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref006)\]. Now, Enoch shows that there is no temporal difference between the two halves of the manuscript as if one part were written significantly later than the other. On the contrary, both scribes are estimated to have worked on their respective part of the scroll of 1QIsa<sup>a</sup> in the same period. [Fig 2](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone-0323185-g002) shows that Enoch dates the two halves consistently between 180–100 BCE.

<sup>a</sup>.

The left 3 columns are from the first half of the manuscript, the right 3 columns are from the second half of the manuscript.

## 5 The Enoch approach to dating ancient manuscripts

To our knowledge, Enoch is the first complete machine-learning-based model that employs raw image inputs to deliver probabilistic date predictions for handwritten manuscripts utilizing the probability distribution from <sup>14</sup>C output, and that is completed by palaeographic input while ensuring transparency and interpretability through its explainable design. Also, Enoch’s integration of multiple dating methods yields a strongly improved value of sources of evidence and allows for a mutual confirmation of evidence from the two sources—physical (material) and geometric (shape-based). As an illustrative example, samples 4Q259 and 4Q319 show that Enoch can accurately find a similar date estimate for the same writing style. The accepted 2
 calibrated range of 4Q259 was used to train Enoch. 4Q259 contains text that is part of the so-called Rule of the Community. 4Q319 contains a calendrical text. Due to perceived generic differences, 4Q319 received a separate classification number but is materially actually part of the same manuscript as 4Q259 \[

[42](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref042)\]. [Fig 3](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone-0323185-g003) shows that Enoch was able to give a date prediction estimate for 4Q319 that is similar to the accepted 2
 calibrated range of 4Q259 (see Sect 7.5 in 

[S7 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s007)).

*(a)* from full spectrum colour image to binarized image to <sup>14</sup>C plot for 4Q259 that went into the training of Enoch. *(b)*, from full spectrum colour image to binarized image to Enoch’s date prediction plot for 4Q319 (see also illustration 9 in [S5 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s005)). Red bars represent the probability of each date bin. The blue curve shows the smoothed distribution. Grey spikes indicate the local uncertainty of the estimate.

This study in style-based date prediction using the Enoch approach is a first step. The advantage of the Enoch model is that it provides quantified objectivity to palaeography, reducing the method’s subjectivity and the role of tacit expert knowledge, by offering a limited number of probability-based options on empirical grounds, both physical (<sup>14</sup>C) as well as geometric (shape-based analysis) evidence, that can assist palaeographers to substantiate, sharpen, or modify their own estimate for an individual manuscript. Also, the methods underpinning Enoch can be used for date prediction in other partially-dated manuscript collections. Finally, we did not take any model that is already available, but we developed a robust model that can (1) predict dates using only a very small amount of data, i.e., 24 sample or data points, (2) deal with uncertainty, and (3) provide explainability.

It could be argued that the style-based predictions are influenced by the <sup>14</sup>C-based training of the model. However, the leave-one-out validation results indicate that unseen samples obtain their interpolated position on the time axis based on the detected handwriting style in the images. The placement of an unseen sample on the time axis is not fundamentally constrained. Any date in the time range of 300 BCE–200 CE could have been reached, looking at all style-based dates empirically covered by the model.

In this study, we have avoided using palaeographic estimates as target values for machine learning because our goal is to provide physical (material) and geometric (shape-based) evidences for manuscript dating. While the use of palaeographic estimates as target values for machine learning is technically possible, we consider it too risky, given the existing uncertainties and lack of consensus associated with the precise dating of individual manuscripts.

In its manuscript analysis, Enoch differs from traditional palaeographic approaches. Enoch emphasizes shared characteristics and similarity matching between trained and test manuscripts, whereas traditional palaeography focuses on subtle differences that are assumed to be indicative for style development. Combining dissimilarity matching and adaptive reinforcement learning can uncover hidden patterns. This interdisciplinary fusion may enrich our understanding of textual content, material properties, and historical context, leading to enhanced interpretations of the past. This remains a task for the future. New <sup>14</sup>C evidence or, with new discoveries, a whole range of date-bearing manuscripts can be added to Enoch’s training data for further refinement and precision, continuously improving accuracy. The consequences of each newly added manuscript sample to the Dead Sea Scrolls <sup>14</sup>C reference collection can now easily be computed using the Enoch approach.

Although the limited data were insufficient for a full deployment of deep-learning in the prediction task ([S6 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s006)), future research needs to address the problems of sparse labeling and high dimensionality. It is to be expected that new solutions will appear here, because these problems are encountered in many application domains. If palaeographers are willing to accept the use of ‘black box’, pre-trained deep-learning models that are based on completely extraneous large image and photograph collections, future research may be directed at adapting the output of such models to the vectorial regression-based date-prediction task that is proposed in the current article.

## 6 Aramaic/Hebrew script development in ancient Judaea

The results of this study lead to four novel insights into Aramaic/Hebrew script development during the period under consideration and the date of individual manuscripts.

First, <sup>14</sup>C date ranges and Enoch’s style-based estimates are overall older than previous palaeographic estimates. These older dates for the scrolls are realistic. Hasmonaean-type manuscripts have accepted 2
 calibrated ranges that allow for older dates in the first half of the second century BCE, and sometimes slightly earlier, instead of only circa 150–50 BCE. There are no compelling palaeographic or historical reasons that preclude these older dates as reliable time markers for the ‘Hasmonaean’ script. This also applies to the accepted 2

 calibrated range for 4Q70 and its ‘Archaic’ script.


Second, ‘Herodian’ script emerged earlier than previously thought. This suggests that the ‘Hasmonaean’ and ‘Herodian’ scripts were not transitioning from the mid-first century BCE onward, but that they existed next to each other at a considerably earlier date.

Third, this novel approach of palaeography leads to a new chronology of the scrolls that impacts our understanding of the history of ancient Judaea and the people behind the scrolls. Hypotheses about whether the movement behind the scrolls originated in the second or first century BCE will need to be reconsidered in light of Enoch’s second-century BCE date predictions for Hasmonaean-type manuscripts such as 1QS and 4Q163 ([S7 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s007)), bearing texts that are regarded typical for the movement. Scholars often assume that the rise and expansion of the Hasmonaean kingdom from the mid-second century BCE onward caused a rise in literacy and gave a push to scribal and intellectual culture. Yet, the results of this study attest to the copying of multiple literary manuscripts before this period. One example is 4Q109, a copy of the biblical book of Ecclesiastes, a book which scholars tentatively date to the end of the third century BCE \[[15](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref015)\], for which Enoch gives a third-century BCE date prediction ([S7 Appendix](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.s007)), close to Archaic-type manuscripts such as 4Q52 and 4Q70—copies of the biblical books of Samuel and Jeremiah.

Fourth, this study’s <sup>14</sup>C result for 4Q114 and Enoch’s date prediction for 4Q109 now establish these to be the first known fragments of a biblical book from the time of their presumed authors \[[15](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323185#pone.0323185.ref015)\].

The results of this study thus dismantle unsubstantiated historical suppositions and chronological limitations, and call into question the validity of the default model’s relative typology. This relative typology can only be maintained with restrictions. The spread of the Hasmonaean-type manuscripts over the timeline does not affect the default relative typology in a major way, but the older, second-century BCE date ranges of the Herodian-type manuscripts challenge the relative typology. More research is needed to solve this issue.

## Supporting information

### [S1 Appendix.](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0323185.s001) The dating problem of the Dead Sea Scrolls.

[https://doi.org/10.1371/journal.pone.0323185.s001](https://doi.org/10.1371/journal.pone.0323185.s001)

(PDF)

### [S2 Appendix.](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0323185.s002) Radiocarbon dating of the Dead Sea Scrolls.

[https://doi.org/10.1371/journal.pone.0323185.s002](https://doi.org/10.1371/journal.pone.0323185.s002)

(PDF)

### [S3 Appendix.](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0323185.s003) <sup>14</sup>C determinations and calibrated date plots.

[https://doi.org/10.1371/journal.pone.0323185.s003](https://doi.org/10.1371/journal.pone.0323185.s003)

(PDF)

### [S4 Appendix.](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0323185.s004) Palaeography and radiocarbon dating of the Dead Sea Scrolls.

[https://doi.org/10.1371/journal.pone.0323185.s004](https://doi.org/10.1371/journal.pone.0323185.s004)

(PDF)

### [S5 Appendix.](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0323185.s005) Artificial intelligence (AI) in dating the scrolls.

[https://doi.org/10.1371/journal.pone.0323185.s005](https://doi.org/10.1371/journal.pone.0323185.s005)

(PDF)

### [S6 Appendix.](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0323185.s006) On the use of pre-trained deep learning methods for image-based dating.

[https://doi.org/10.1371/journal.pone.0323185.s006](https://doi.org/10.1371/journal.pone.0323185.s006)

(PDF)

### [S7 Appendix.](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0323185.s007) Enoch’s date predictions for 135 previously undated manuscripts.

[https://doi.org/10.1371/journal.pone.0323185.s007](https://doi.org/10.1371/journal.pone.0323185.s007)

(PDF)

### [S8 Appendix.](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0323185.s008) Comparative plots for different information sources.

[https://doi.org/10.1371/journal.pone.0323185.s008](https://doi.org/10.1371/journal.pone.0323185.s008)

(PDF)

### [S9 Appendix.](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0323185.s009) List of images for different tests.

[https://doi.org/10.1371/journal.pone.0323185.s009](https://doi.org/10.1371/journal.pone.0323185.s009)

(PDF)

### [S12 Appendix.](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0323185.s012) Worksheet of comparative data for 2
<sup>14</sup>C dates and traditional palaeographic estimates.

[https://doi.org/10.1371/journal.pone.0323185.s012](https://doi.org/10.1371/journal.pone.0323185.s012)

(PDF)

## Acknowledgments

The authors thank P. Shor, J. Uziel, T. Bitler, H. Libman, B. Riestra, O. Rosengarten, and S. Halevi at the Dead Sea Scrolls Unit of the Israel Antiquities Authority (IAA) and E. Boaretto (advisor to the IAA from the Weizmann Institute of Science, Jerusalem) for providing physical samples and multispectral images of the scrolls—courtesy of the Leon Levy Dead Sea Scrolls Digital Library; Brill Publishers for the Dead Sea Scrolls images from the Brill Collection; A. Aerts-Bijma and D. Paul for handling and measuring the <sup>14</sup>C samples at the Center for Isotope Research (Groningen); S. Legnaioli for the Raman analyses performed at the CNR-ICCOM (Pisa); A. Krauss and T. van der Werff for their contributions to developing and testing Enoch; L. Bouma for cleaning images; D. Longacre, G. Hayes, A.W. Aksu, H. van der Schoor, C. van der Veer, and M. van Dijk for their contributions to preparing images for training Enoch; M.W. Dee for advising on and inspecting the code and data acquisition process from OxCal to the Enoch model at the Center for Isotope Research (Groningen). All necessary permits were obtained for the described study, which complied with all relevant regulations.

## References

1. \[1\].
            Brooke G, Hempel C. T&T Clark companion to the dead sea scrolls. London: T&T Clark. 2018.2. \[2\].
            Nongbri B. Palaeographic analysis of codices from the early christian period: a point of method. J Study New Testament. 2019;42(1):84–97.3. \[3\].
            Orsini P. Introduction. Studies on greek and coptic majuscule scripts and books. Berlin: De Gruyter. 2018. p. VII–XVI.4. \[4\].
            Orsini P, Clarysse W. Early new testament manuscripts and their dates: a critique of theological palaeography. Ephemerides Theologicae Lovanienses. 2012;88:443–74.5. \[5\].
            Pavlopoulos J, Konstantinidou M, Perdiki E, Marthot-Santaniello I, Essler H, Vardakas G, et al. Explainable dating of greek papyri images. Mach Learn. 2024;113(9):6765–86.6. \[6\].
            Popović M, Dhali MA, Schomaker L. Artificial intelligence based writer identification generates new evidence for the unknown scribes of the Dead Sea Scrolls exemplified by the Great Isaiah Scroll (1QIsaa). PLoS One. 2021;16(4):e0249769.  pmid:338820537. \[7\].
            Tigchelaar E. Seventy years of palaeographic dating of the dead sea scrolls. Sacred texts and disparate interpretations: qumran manuscripts seventy years later. BRILL. 2020. p. 258–78. [https://doi.org/10.1163/9789004432796\_014](https://doi.org/10.1163/9789004432796_014)
8. \[8\].
            Puech E. 6 La paléographie des manuscrits de la mer Morte. The Caves of Qumran. BRILL. 2017. p. 96–105. [https://doi.org/10.1163/9789004316508\_008](https://doi.org/10.1163/9789004316508_008)
9. \[9\].
            Cross FM. The development of the Jewish scripts. Leaves from an epigrapher’s notebook: collected papers in Hebrew and West Semitic palaeography and epigraphy. Winona Lake, IN: Eisenbrauns. 2003. p. 1–43.10. \[10\].
            Avigad N. The palaeography of the dead sea scrolls and related documents. Scripta Hierosolymitana. Jerusalem: Magness Press. 1965. p. 56–87.11. \[11\].
            Yardeni A. Textbook of Aramaic, Hebrew and nabataean documentary texts from the judaean desert and related material. The Hebrew University. 2000.12. \[12\].
            Yardeni A. The palaeography of 4QJera – a comparative study. Textus. 1990;15(1):233–68.13. \[13\].
            Bonani G, Ivy S, Wölfli W, Broshi M, Carmi I, Strugnell J. Radiocarbon dating of fourteen dead sea scrolls. Radiocarbon. 1992;34(3):843–9.14. \[14\].
            Jull AJT, Donahue DJ, Broshi M, Tov E. Radiocarbon dating of scrolls and linen fragments from the judean desert. Radiocarbon. 1995;37(1):11–9.15. \[15\].
            Schmid K, Schröter J. The making of the Bible: from the first fragments to sacred scripture. Cambridge, MA: Belknap Press. 2021.16. \[16\].
            Zenger E, Frevel C. Einleitung in das alte Testament. neunte, aktualisierte auflage ed. Stuttgart: Kohlhammer. 2016.17. \[17\].
            He S, Schomaker L. Deep adaptive learning for writer identification based on single handwritten word images. Pattern Recognition. 2019;88:64–74.18. \[18\].
            He S, Schomaker L. FragNet: writer identification using deep fragment networks. IEEE Trans Inform Forens Secur. 2020;15:3013–22.19. \[19\].
            He S, Schomaker L. GR-RNN: Global-context residual recurrent neural networks for writer identification. Pattern Recognit. 2021;117:107975.20. \[20\].
            Zhang Z, Schomaker L. DiverGAN: an efficient and effective single-stage framework for diverse text-to-image generation. Neurocomputing. 2022;473:182–98.21. \[21\].
            Ameryan M, Schomaker L. How to limit label dissipation in neural-network validation: exploring label-free early-stopping heuristics. J Comput Cult Herit. 2023;16(1):1–20.22. \[22\].
            Bronk Ramsey C. Development of the radiocarbon calibration program. Radiocarbon. 2001;43(2A):355–63.23. \[23\].
            Bronk Ramsey C, van der Plicht J, Weninger B. ‘Wiggle matching’ radiocarbon dates. Radiocarbon. 2001;43(2A):381–9.24. \[24\].
            Israel Antiquities Authority. The Leon levy dead sea scrolls digital library. [https://www.deadseascrolls.org.il/explore-the-archive](https://www.deadseascrolls.org.il/explore-the-archive)
25. \[25\].
            Lim T, Alexander P. The Dead Sea Scrolls electronic library (volume 1). 1995.26. \[26\].
            Dhali M, de Wit J, Schomaker L. Binet: degraded-manuscript binarization in diverse document textures and layouts using deep encoder-decoder networks. arXiv preprint 2019. [https://arxiv.org/abs/1911.07930](https://arxiv.org/abs/1911.07930)
27. \[27\].
            Brink A, Bulacu M, Schomaker L. How much handwritten text is needed for text-independent writer verification and identification. In: 2008 19th International Conference on Pattern Recognition (ICPR). Piscataway: IEEE. 2008.28. \[28\].
            Bulacu M, Schomaker L, Vuurpijl L. Writer identification using edge-based directional features. In: Proceedings of the Seventh International Conference on Document Analysis and Recognition. IEEE Comput. Soc. 2003.29. \[29\].
            Schomaker L, Bulacu M. Automatic writer identification using connected-component contours and edge-based features of uppercase Western script. IEEE Trans Pattern Anal Machine Intell. 2004;26(6):787–98.30. \[30\].
            Bulacu M, Schomaker L. Text-independent writer identification and verification using textural and allographic features. IEEE Trans Pattern Anal Mach Intell. 2007;29(4):701–17.  pmid:1729922631. \[31\].
            Dhali MA, Jansen CN, de Wit JW, Schomaker L. Feature-extraction methods for historical manuscript dating based on writing style development. Pattern Recognit Lett. 2020;131:413–20.32. \[32\].
            He S, Samara P, Burgers J, Schomaker L. Image-based historical manuscript dating using contour and stroke fragments. Pattern Recognit. 2016;58:159–71.33. \[33\].
            Sommerschield T, Assael Y, Pavlopoulos J, Stefanak V, Senior A, Dyer C. Machine learning for ancient languages: a survey. Comput Linguist. 2023;1–45.34. \[34\].
            Schomaker L. Monk - search and annotation tools for handwritten manuscripts. [http://monk.hpc.rug.nl/](http://monk.hpc.rug.nl/). 2023.
35. \[35\].
            Adam K, Baig A, Al-Maadeed S, Bouridane A, El-Menshawy S. KERTAS: dataset for automatic dating of ancient Arabic manuscripts. IJDAR. 2018;21(4):283–90.36. \[36\].
            Hoerl AE, Kennard RW. Ridge regression: biased estimation for nonorthogonal problems. Technometrics. 2000;42(1):80–6.37. \[37\].
            Hamid A, Bibi M, Moetesum M, Siddiqi I. Deep learning based approach for historical manuscript dating. In: 2019 International Conference on Document Analysis and Recognition (ICDAR). IEEE. 2019. p. 967–72. [https://doi.org/10.1109/icdar.2019.00159](https://doi.org/10.1109/icdar.2019.00159)
38. \[38\].
            Hodson TO. Root-mean-square error (RMSE) or mean absolute error (MAE): when to use them or not. Geosci Model Dev. 2022;15(14):5481–7.39. \[39\].
            Assael Y, Sommerschield T, Shillingford B, Bordbar M, Pavlopoulos J, Chatzipanagiotou M, et al. Restoring and attributing ancient texts using deep neural networks. Nature. 2022;603(7900):280–3.  pmid:3526476240. \[40\].
            Popović M. Qumran as scroll storehouse in times of crisis? a comparative perspective on judaean desert manuscript collections. J Study Jud. 2012;43(4–5):551–94.41. \[41\].
            Koopmans L, Dhali M, Schomaker L. The effects of character-level data augmentation on style-based dating of historical manuscripts. In: Proceedings of the 12th International Conference on Pattern Recognition Applications and Methods. SCITEPRESS - Science and Technology Publications. 2023. p. 124–35. [https://doi.org/10.5220/0011699500003411](https://doi.org/10.5220/0011699500003411)
42. \[42\].
            Hempel C. The community rules from Qumran: a commentary. Mohr Siebeck. 2020.43. \[43\].
            Bulacu M, Brink A, Zant T van der, Schomaker L. Recognition of handwritten numerical fields in a large single-writer historical collection. In: 2009 10th International Conference on Document Analysis and Recognition. IEEE. 2009. p. 808–12. [https://doi.org/10.1109/icdar.2009.8](https://doi.org/10.1109/icdar.2009.8)